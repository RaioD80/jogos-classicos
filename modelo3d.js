// Motor 3D: mostra um console em camadas que se afastam, gira, e voa até a peça com defeito.
// Cada console é montado por um arquivo da pasta "oficinas", com as peças de pecas.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry, MeshBasicMaterial, MeshStandardMaterial, HemisphereLight, DirectionalLight,
  PMREMGenerator, NeutralToneMapping, PCFShadowMap, BackSide, Raycaster, Vector2, Vector3, Box3, Color,
} from "./lib/three.js";
import { criarKit, tapete, contato } from "./pecas.js";

// Estúdio de foto usado só nos reflexos: sala clara com painéis de luz.
function estudio(renderer) {
  const sala = new Scene();
  const painel = (w, h, d, x, y, z, cor, forca, extra) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(cor).multiplyScalar(forca), ...extra }));
    m.position.set(x, y, z); sala.add(m);
  };
  painel(40, 24, 40, 0, 6, 0, "#ece6dc", .55, { side: BackSide });
  painel(40, .2, 40, 0, -5.8, 0, "#caa775", .5);
  painel(16, .2, 9, -3, 17, 2, "#fffaf2", 11);
  painel(.2, 11, 16, -19, 8, 0, "#fff6ea", 6);
  painel(.2, 9, 5, 19, 8, -6, "#d5e4ff", 7);
  painel(14, 5, .2, 4, 11, -19, "#e8eeff", 5);
  painel(22, 5, .2, 0, 5, 19, "#fff8ee", 2.6);
  const g = new PMREMGenerator(renderer), mapa = g.fromScene(sala, .025).texture;
  g.dispose();
  return mapa;
}

/**
 * montar(kit) cria as peças e devolve as medidas do enquadramento:
 * largo e alto (console montado), abre (altura extra ao desmontar), centro e sobe (altura do olhar), piso (base apoiada no tapete).
 */
export function criarModelo(canvas, montar, { aoTocar, aoEscolher, etiquetas }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const cena = new Scene(), camera = new PerspectiveCamera(28, 1, 1, 200);
  cena.environment = estudio(renderer);
  cena.environmentIntensity = .42;
  cena.add(new HemisphereLight("#ffffff", "#cbb896", .35));
  const sol = new DirectionalLight("#fff6ea", 2.1);
  sol.position.set(-8, 17, 9); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 3.5; sol.shadow.bias = -.0004; sol.shadow.normalBias = .035;
  Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 });
  sol.shadow.camera.updateProjectionMatrix();
  cena.add(sol, sol.target);

  const modelo = new Group(); cena.add(modelo);
  const kit = criarKit(modelo), medidas = montar(kit), { camadas, alvos } = kit;
  kit.fundir();

  const chao = new Mesh(new PlaneGeometry(44, 44), new MeshStandardMaterial({ map: tapete(), transparent: true, roughness: .95, envMapIntensity: .5 }));
  chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; modelo.add(chao);

  const mancha = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: contato(), transparent: true, depthWrite: false, toneMapped: false }));
  mancha.rotation.x = -Math.PI / 2; mancha.scale.set(medidas.piso[0] * 1.56, medidas.piso[1] * 1.56, 1); modelo.add(mancha);

  // Cantos de cada camada, para a etiqueta saber onde a peça está na tela.
  camadas.forEach((c) => {
    const y = c.g.position.y; c.g.position.y = 0; c.g.updateMatrixWorld(true);
    const { min, max } = new Box3().setFromObject(c.g); c.g.position.y = y;
    c.cantos = [min.x, max.x].flatMap((a) => [min.z, max.z].map((b) => new Vector3(a, (min.y + max.y) / 2, b)));
    c.meio = min.clone().add(max).multiplyScalar(.5); c.tamanho = max.clone().sub(min); c.fora = 0;
    if (!c.nome || !etiquetas) return;
    c.etiqueta = document.createElement("li");
    const botao = document.createElement("button"); botao.type = "button"; botao.textContent = c.nome;
    botao.addEventListener("click", () => aoEscolher(c.nome));
    c.etiqueta.append(botao); etiquetas.append(c.etiqueta);
  });

  // ---------- Movimento ----------
  let giro = -.5, abertura = 0, meta = 0, destaque = null, tingido = false, sujo = true, arrasto = null, brilho = .22;
  // Voo da câmera: 0 mostra o console inteiro, 1 está perto do alvo. O alvo é uma peça (destaque) ou uma camada inteira (perto).
  let perto = null, voo = 0, largura = 0, altura = 0;
  const alvo = { x: 0, y: 0, z: 0, d: 20, elev: .52 }, LONGE = 16;
  const LARANJA = new Color("#ff8a00"), foco = new Vector3(), caixaPeca = new Box3(), ponto = new Vector3();
  const parado = matchMedia("(prefers-reduced-motion: reduce)");

  function ajustar() {
    largura = canvas.clientWidth; altura = canvas.clientHeight;
    if (!largura || !altura) return;
    renderer.setSize(largura, altura, false);
    camera.aspect = largura / altura;
    sujo = true;
  }
  new ResizeObserver(ajustar).observe(canvas);

  function posicionar() {
    camadas.forEach((c) => { c.g.position.y = c.y + c.sobe * abertura + c.fora * LONGE; c.g.position.z = c.frente * abertura; c.g.visible = Math.abs(c.fora) < .97; });
    chao.position.y = Math.min(...camadas.map(({ g }) => g.position.y)) - .01;
    mancha.position.y = chao.position.y + .01;
    mancha.material.opacity = perto === camadas[0] ? .8 : .8 * (1 - voo);
    modelo.rotation.y = giro + (parado.matches ? 0 : .3 * abertura);
    // Enquadra a altura e a largura que o modelo ocupa agora.
    const alto = medidas.alto + medidas.abre * abertura, largo = medidas.largo;
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(alto / 2 / meia, largo / 2 / (meia * camera.aspect)) + 3;
    const centro = medidas.centro + medidas.sobe * abertura, elev = .52, sem = Math.sin(modelo.rotation.y), cos = Math.cos(modelo.rotation.y);
    if (destaque) {
      modelo.updateMatrixWorld(true);
      caixaPeca.makeEmpty();
      alvos.forEach((m) => { if (m.userData.peca === destaque) caixaPeca.expandByObject(m); });
      caixaPeca.getCenter(foco);
      // Peça pequena é vista mais de perto; conjunto espalhado, de mais longe.
      const raio = caixaPeca.getSize(ponto).length() / 2;
      Object.assign(alvo, { x: foco.x, y: foco.y, z: foco.z, d: Math.min(dist * .62, Math.max(dist * .25, (raio + .9) / (meia * Math.min(1, camera.aspect)))), elev: .62 });
    } else if (perto) {
      // Camada deitada é vista mais de cima; o cartucho em pé, de frente.
      const { meio, tamanho: t, g } = perto, mz = meio.z + g.position.z, emPe = t.y > t.z * 1.4, e = emPe ? .22 : .86;
      const vista = (emPe ? t.y : t.y * Math.cos(e) + (Math.abs(t.x * sem) + Math.abs(t.z * cos)) * Math.sin(e)) * .5 + .3;
      Object.assign(alvo, { x: meio.x * cos + mz * sem, y: meio.y + g.position.y, z: mz * cos - meio.x * sem, d: Math.max(vista / meia, ((Math.abs(t.x * cos) + Math.abs(t.z * sem)) * .5 + .3) / (meia * camera.aspect)) + t.z * .25, elev: e });
    }
    const mais = (a, b) => a + (b - a) * voo, d = mais(dist, alvo.d), alvoY = mais(centro, alvo.y), x = alvo.x * voo, z = alvo.z * voo, el = mais(elev, alvo.elev);
    camera.position.set(x, alvoY + Math.sin(el) * d, z + Math.cos(el) * d);
    camera.lookAt(x, alvoY, z);
    // Abre espaço à esquerda para as etiquetas.
    camera.setViewOffset(largura, altura, -largura * (largura < 520 ? .1 : .055) * abertura * (1 - voo), 0, largura, altura);
    const luzY = perto ? alvoY : centro;
    sol.target.position.set(0, luzY, 0); sol.position.set(-8, luzY + 17, 9);
    renderer.shadowMap.needsUpdate = true;
  }

  // Cada etiqueta fica à esquerda, na altura da camada, com um traço até ela.
  function etiquetar() {
    if (!etiquetas) return;
    const forca = Math.max(0, abertura * 4 - 3) * (1 - voo);
    etiquetas.style.opacity = forca; etiquetas.style.visibility = forca ? "visible" : "hidden";
    if (!forca) return;
    camera.updateMatrixWorld(); modelo.updateMatrixWorld(true);
    let anterior = -99;
    camadas.filter((c) => c.etiqueta).map((c) => {
      let x = 9, y = 0;
      c.cantos.forEach((v) => { ponto.copy(v).applyMatrix4(c.g.matrixWorld).project(camera); if (ponto.x < x) { x = ponto.x; y = ponto.y; } });
      return { c, x: (x + 1) / 2 * largura, y: (1 - y) / 2 * altura };
    }).sort((a, b) => a.y - b.y).forEach(({ c, x, y }) => {
      y = anterior = Math.max(y, anterior + 24);
      c.etiqueta.style.transform = `translateY(${y.toFixed(1)}px)`;
      c.etiqueta.style.width = `${Math.max(0, x - 6).toFixed(1)}px`;
    });
  }

  function destacar(peca, tinta) {
    destaque = peca; tingido = !!tinta;
    kit.materiais().forEach((m) => {
      const { cor, brilho: emite, forca, transparente, grava } = m.userData, dela = m.userData.peca === peca, some = !!peca && !dela;
      // As outras peças ficam transparentes para a escolhida aparecer.
      m.transparent = transparente || some;
      m.opacity = some ? .1 : 1;
      m.depthWrite = grava && !some;
      m.color.copy(cor); m.emissive.copy(emite); m.emissiveIntensity = some ? 0 : forca;
      // tinta muda a cor da peça (plástico amarelado); sem ela, a peça brilha em laranja.
      if (peca && dela) { if (tinta) m.color.set(tinta); else m.emissive.copy(LARANJA); }
      m.needsUpdate = true;
    });
    modelo.traverse((m) => { if (m.isMesh && m !== chao && m !== mancha) { m.userData.sombra ??= m.castShadow; m.castShadow = m.userData.sombra && (!peca || m.userData.peca === peca); } });
    sujo = true;
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    if (Math.abs(meta - abertura) > .0005) { abertura += (meta - abertura) * (parado.matches ? 1 : .12); sujo = true; }
    const metaVoo = destaque || perto ? 1 : 0;
    if (Math.abs(metaVoo - voo) > .0005) { voo += (metaVoo - voo) * (parado.matches ? 1 : .07); sujo = true; }
    // Com uma camada de perto, as outras saem de cena: as de cima sobem e as de baixo descem.
    camadas.forEach((c) => {
      const m = !perto || c === perto ? 0 : Math.sign(c.y + c.sobe - perto.y - perto.sobe) || 1;
      if (Math.abs(m - c.fora) > .0005) { c.fora += (m - c.fora) * (parado.matches ? 1 : .1); sujo = true; }
    });
    const pulsa = destaque && !tingido;
    if (pulsa && !parado.matches) { brilho = .2 + Math.sin(agora / 420) * .16; sujo = true; }
    if (!sujo || !largura || !canvas.checkVisibility()) return;
    if (pulsa) kit.materiais().forEach((m) => { if (m.userData.peca === destaque) m.emissiveIntensity = brilho; });
    sujo = false;
    posicionar();
    renderer.render(cena, camera);
    etiquetar();
  }

  const girar = (d) => { giro += d; sujo = true; };
  canvas.addEventListener("pointerdown", (e) => { arrasto = { x: e.clientX, y: e.clientY, andou: 0 }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!arrasto) return;
    const d = e.clientX - arrasto.x;
    arrasto.andou += Math.abs(d) + Math.abs(e.clientY - arrasto.y);
    arrasto.x = e.clientX; arrasto.y = e.clientY;
    girar(d * .008);
  });
  canvas.addEventListener("pointercancel", () => { arrasto = null; });
  canvas.addEventListener("pointerup", (e) => {
    const foiToque = arrasto && arrasto.andou < 6;
    arrasto = null;
    if (!foiToque) return;
    const q = canvas.getBoundingClientRect(), raio = new Raycaster();
    raio.setFromCamera(new Vector2(((e.clientX - q.left) / q.width) * 2 - 1, 1 - ((e.clientY - q.top) / q.height) * 2), camera);
    const peca = raio.intersectObjects(destaque ? alvos : modelo.children, true)[0]?.object.userData.peca;
    if (peca) aoTocar(peca);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); girar(e.key === "ArrowLeft" ? -.2 : .2); }
  });

  ajustar();
  requestAnimationFrame(quadro);
  const aproximar = (nome) => { perto = camadas.find((c) => c.nome === nome) ?? null; sujo = true; };
  return { abrir: (v) => { meta = v; }, destacar, aproximar };
}
