// Atari 2600 simplificado, montado com peças que se afastam na vertical.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace, HemisphereLight, DirectionalLight, Raycaster, Vector2, Vector3, Box3,
} from "./lib/three.js";

const LARG = 8.6, PROF = 5.8;

function textura(w, h, desenhar) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  desenhar(c.getContext("2d"), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const madeira = () => textura(1024, 96, (g, w, h) => {
  g.fillStyle = "#8a5329"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const y = (i * 37) % h;
    g.strokeStyle = i % 3 ? "#5f3417aa" : "#b9783f88";
    g.lineWidth = 1 + (i % 3);
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .008 + i) * 5);
    g.stroke();
  }
});

const trilhas = () => textura(1024, 640, (g, w, h) => {
  g.fillStyle = "#2c6b3f"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#57a066"; g.lineWidth = 4;
  for (let i = 0; i < 46; i++) {
    const x = (i * 211) % w, y = (i * 97) % h, d = 60 + (i * 53) % 190;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + d, y); g.lineTo(x + d + 40, y + 40); g.lineTo(x + d + 40, y + 40 + d / 2); g.stroke();
    g.fillStyle = "#d8c98a"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
  }
});

const escrito = (texto, fundo, cor, w = 512, h = 128) => textura(w, h, (g) => {
  g.fillStyle = fundo; g.fillRect(0, 0, w, h);
  g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle";
  let corpo = h * .6;
  do { g.font = `600 ${corpo}px "Work Sans", sans-serif`; corpo -= 4; } while (g.measureText(texto).width > w * .84);
  g.fillText(texto, w / 2, h / 2);
});

export function criarAtari(canvas, { aoTocar }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 200);
  cena.add(new HemisphereLight("#ffffff", "#8b8f98", 2.2));
  const sol = new DirectionalLight("#fff4e0", 2.8); sol.position.set(-6, 12, 8); cena.add(sol);
  const contra = new DirectionalLight("#cfe0ff", 1.2); contra.position.set(8, 4, -8); cena.add(contra);

  const modelo = new Group(); cena.add(modelo);
  const materiais = [];
  const mat = (cor, extra = {}) => { const m = new MeshStandardMaterial({ color: cor, roughness: .65, ...extra }); materiais.push(m); return m; };
  const alvos = [];

  // Cada camada tem a posição montada (y) e quanto sobe ao desmontar.
  const camadas = [];
  const camada = (y, sobe, frente = 0) => { const g = new Group(); g.position.y = y; modelo.add(g); camadas.push({ g, y, sobe, frente }); return g; };
  const por = (pai, geo, material, x, y, z, peca) => {
    const m = new Mesh(geo, material); m.position.set(x, y, z);
    if (peca) { m.userData.peca = peca; alvos.push(m); }
    pai.add(m); return m;
  };
  const caixa = (pai, w, h, d, material, x, y, z, peca) => por(pai, new BoxGeometry(w, h, d), material, x, y, z, peca);

  // Base: bandeja aberta
  const base = camada(0, -2.3), preto = () => mat("#26272b");
  caixa(base, LARG, .14, PROF, preto(), 0, .07, 0);
  [[0, PROF / 2 - .08, LARG, .16], [0, -PROF / 2 + .08, LARG, .16], [-LARG / 2 + .08, 0, .16, PROF - .32], [LARG / 2 - .08, 0, .16, PROF - .32]]
    .forEach(([x, z, w, d]) => caixa(base, w, .5, d, preto(), x, .39, z));
  [[-3.7, -2.3], [3.7, -2.3], [-3.7, 2.3], [3.7, 2.3]].forEach(([x, z]) => por(base, new CylinderGeometry(.16, .2, .42, 16), mat("#3a3b41"), x, .33, z));

  // Placa
  const placa = camada(.66, -.4);
  caixa(placa, 7.4, .08, 4.3, mat("#ffffff", { map: trilhas(), roughness: .5 }), 0, 0, -.3);
  const chip = (nome, w, x, z, peca) => {
    const g = new Group(); g.position.set(x, .04, z); placa.add(g);
    caixa(g, w, .2, .55, mat("#1a1b1e"), 0, .16, 0, peca);
    const topo = mat("#ffffff", { map: escrito(nome, "#1a1b1e", "#e8ecef", 512, Math.round(512 * .55 / w)) });
    caixa(g, w * .98, .01, .53, topo, 0, .266, 0, peca);
    const n = Math.round(w / .16), pinos = mat("#c9ced6", { metalness: .7, roughness: .35 });
    for (let i = 0; i < n; i++) [-1, 1].forEach((l) => caixa(g, .06, .16, .06, pinos, (i - (n - 1) / 2) * .15, .08, l * .31, peca));
  };
  chip("TIA", 1.9, -1.9, .1, "tia");
  chip("6507", 1.4, .15, .1);
  chip("RIOT", 1.9, 2.2, .1, "riot");
  // Encaixe do cartucho
  caixa(placa, 3, .5, .5, mat("#3b3d45"), 0, .29, -1.3, "encaixe");
  caixa(placa, 2.7, .02, .2, mat("#0b0b0d"), 0, .55, -1.3, "encaixe");
  for (let i = 0; i < 12; i++) caixa(placa, .1, .03, .16, mat("#d9b44a", { metalness: .8, roughness: .3 }), (i - 5.5) * .21, .56, -1.3, "encaixe");
  // Regulador de tensão e capacitores
  caixa(placa, .5, .4, .2, mat("#1a1b1e"), 3.1, .34, -1.5, "regulador");
  caixa(placa, .5, .75, .06, mat("#c9ced6", { metalness: .7, roughness: .3 }), 3.1, .5, -1.63, "regulador");
  [[2.35, -1.6, .2, .6], [2.4, -1.0, .15, .45], [3.1, -.85, .17, .5]].forEach(([x, z, r, h]) => {
    por(placa, new CylinderGeometry(r, r, h, 24), mat("#2b3a55"), x, .04 + h / 2, z, "capacitores");
    por(placa, new CylinderGeometry(r * .92, r * .92, .02, 24), mat("#c9ced6", { metalness: .6, roughness: .3 }), x, .05 + h, z, "capacitores");
  });
  for (let i = 0; i < 9; i++) {
    const m = por(placa, new CylinderGeometry(.05, .05, .3, 10), mat(i % 2 ? "#c9a26a" : "#a9643a"), -2.9 + i * .34, .1, 1.25); m.rotation.x = Math.PI / 2;
  }

  // Blindagem de metal, com janela para o cartucho
  const blind = camada(.78, 1.5), metal = () => mat("#b4bac3", { metalness: .55, roughness: .4 });
  caixa(blind, 6, .06, 1.75, metal(), 0, .46, .1);
  caixa(blind, 6, .06, .3, metal(), 0, .46, -1.8);
  [-1, 1].forEach((l) => caixa(blind, 1.4, .06, .9, metal(), l * 2.3, .46, -1.22));
  caixa(blind, 6, .46, .05, metal(), 0, .23, .97); caixa(blind, 6, .46, .05, metal(), 0, .23, -1.95);
  [-1, 1].forEach((l) => caixa(blind, .05, .46, 2.9, metal(), l * 3, .23, -.5));
  for (let i = 0; i < 7; i++) por(blind, new CylinderGeometry(.09, .09, .02, 14), mat("#5b616b"), -2.4 + i * .8, .5, .5);

  // Tampa: perfil em cunha, com degrau e painel inclinado
  const tampa = camada(.64, 3.6);
  const perfil = new Shape();
  [[2.9, 0], [2.9, .5], [.55, .78], [.35, 1.02], [-1.35, 1.62], [-2.9, 1.62], [-2.9, 0]].forEach(([z, y], i) => (i ? perfil.lineTo(z, y) : perfil.moveTo(z, y)));
  const cunha = new ExtrudeGeometry(perfil, { depth: LARG, bevelEnabled: false });
  cunha.rotateY(-Math.PI / 2); cunha.translate(LARG / 2, 0, 0);
  por(tampa, cunha, preto(), 0, 0, 0);
  // Frisos da parte da frente
  const incl = Math.atan2(.28, 2.35);
  for (let i = 0; i < 30; i++) {
    const m = caixa(tampa, .12, .07, 2.25, mat("#34353b"), (i - 14.5) * .28, .67, 1.72); m.rotation.x = incl;
  }
  // Painel inclinado: filete laranja, encaixe e chaves
  const inclP = Math.atan2(.6, 1.7);
  const painel = new Group(); painel.position.set(0, 1.32, -.5); painel.rotation.x = inclP; tampa.add(painel);
  caixa(painel, 8.2, .03, 1.62, mat("#d9772b"), 0, .01, 0);
  caixa(painel, 8.08, .04, 1.5, mat("#1c1d20"), 0, .015, 0);
  caixa(painel, 3.1, .05, .62, mat("#050506"), 0, .02, -.32);
  const legenda = mat("#ffffff", { map: escrito("game reset", "#1c1d20", "#e8ecef") });
  [-3.4, -2.2, 2.2, 3.4].forEach((x, i) => {
    caixa(painel, .34, .05, .7, mat("#08080a"), x, .025, -.12, "chaves");
    const m = por(painel, new CylinderGeometry(.075, .1, .5, 16), mat("#dfe3e8", { metalness: .75, roughness: .25 }), x, .26, -.12 + (i % 2 ? .08 : -.08), "chaves");
    m.rotation.x = i % 2 ? .35 : -.35;
  });
  caixa(painel, 1.2, .045, .28, legenda, 3.4, .02, .45);
  // Frente de madeira
  const frente = camada(.12, 2.0, 1.1);
  caixa(frente, LARG, .98, .1, mat("#ffffff", { map: madeira(), roughness: .5 }), 0, .5, PROF / 2 + .05);

  // Cartucho
  const cart = camada(1.75, 5.4);
  caixa(cart, 2.7, 2, .55, mat("#1c1c1e"), 0, .75, -1.02);
  caixa(cart, 2.4, 1.3, .02, mat("#ffffff", { map: escrito("River Raid", "#d9772b", "#1c1c1e", 512, 278) }), 0, .95, -.735);

  // ---------- Movimento ----------
  let giro = -.5, abertura = 0, meta = 0, destaque = null, sujo = true, arrasto = null;
  let brilho = 0;
  // Voo da câmera: 0 mostra o console inteiro, 1 está perto da peça escolhida.
  let voo = 0;
  const foco = new Vector3(), caixaPeca = new Box3();
  const parado = matchMedia("(prefers-reduced-motion: reduce)");

  function ajustar() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    sujo = true;
  }
  new ResizeObserver(ajustar).observe(canvas);

  function posicionar() {
    camadas.forEach(({ g, y, sobe, frente }) => { g.position.y = y + sobe * abertura; g.position.z = frente * abertura; });
    modelo.rotation.y = giro;
    // Enquadra a altura e a largura que o modelo ocupa agora.
    const alto = 5.6 + 7.6 * abertura, largo = 11.8;
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(alto / 2 / meia, largo / 2 / (meia * camera.aspect)) + 3;
    const centro = 1.2 + 1.5 * abertura, elev = .5;
    if (destaque) {
      modelo.updateMatrixWorld(true);
      caixaPeca.makeEmpty();
      alvos.forEach((m) => { if (m.userData.peca === destaque) caixaPeca.expandByObject(m); });
      caixaPeca.getCenter(foco);
    }
    const d = dist * (1 - .52 * voo), alvoY = centro + (foco.y - centro) * voo;
    const x = foco.x * voo, z = foco.z * voo;
    camera.position.set(x, alvoY + Math.sin(elev) * d, z + Math.cos(elev) * d);
    camera.lookAt(x, alvoY, z);
  }

  function destacar(peca) {
    destaque = peca;
    // As outras peças ficam transparentes para a escolhida aparecer.
    modelo.traverse((m) => {
      if (!m.isMesh) return;
      const dela = m.userData.peca === peca;
      m.material.transparent = !!peca && !dela;
      m.material.opacity = peca && !dela ? .13 : 1;
      m.material.depthWrite = !peca || dela;
      m.material.emissive.set(peca && dela ? "#ff9d00" : "#000000");
      m.material.needsUpdate = true;
    });
    sujo = true;
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    if (Math.abs(meta - abertura) > .001) { abertura += (meta - abertura) * (parado.matches ? 1 : .14); sujo = true; }
    const metaVoo = destaque ? 1 : 0;
    if (Math.abs(metaVoo - voo) > .001) { voo += (metaVoo - voo) * (parado.matches ? 1 : .07); sujo = true; }
    if (destaque && !parado.matches) { brilho = .45 + Math.sin(agora / 450) * .25; sujo = true; } else brilho = .5;
    if (!sujo || !canvas.checkVisibility()) return;
    if (destaque) alvos.forEach((m) => { if (m.userData.peca === destaque) m.material.emissiveIntensity = brilho; });
    sujo = false;
    posicionar();
    renderer.render(cena, camera);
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
    const alvo = raio.intersectObjects(destaque ? alvos : modelo.children, true)[0]?.object.userData.peca;
    if (alvo) aoTocar(alvo);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); girar(e.key === "ArrowLeft" ? -.2 : .2); }
  });

  ajustar();
  requestAnimationFrame(quadro);
  return { abrir: (v) => { meta = v; }, destacar };
}
