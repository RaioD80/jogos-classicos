// Motor 3D: mostra um console em camadas que se afastam, gira, e voa até a peça com defeito.
// Cada console é montado por um arquivo da pasta "oficinas".
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace, HemisphereLight, DirectionalLight, Raycaster, Vector2, Vector3, Box3,
} from "./lib/three.js";
export { Group, CylinderGeometry, ExtrudeGeometry, Shape };

// ---------- Formas vistas de cima: x para a direita, z para a frente ----------

export function redondo(w, d, r, x = 0, z = 0) {
  const s = new Shape(), a = x - w / 2, b = -z - d / 2, c = a + w, e = b + d;
  s.moveTo(a + r, b); s.lineTo(c - r, b); s.quadraticCurveTo(c, b, c, b + r); s.lineTo(c, e - r); s.quadraticCurveTo(c, e, c - r, e);
  s.lineTo(a + r, e); s.quadraticCurveTo(a, e, a, e - r); s.lineTo(a, b + r); s.quadraticCurveTo(a, b, a + r, b);
  return s;
}
export function circulo(r, x = 0, z = 0) { const s = new Shape(); s.absarc(x, -z, r, 0, Math.PI * 2); return s; }
export function comFuros(forma, ...furos) { forma.holes.push(...furos); return forma; }

// ---------- Texturas ----------

export function textura(w, h, desenhar) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  desenhar(c.getContext("2d"), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export const madeira = () => textura(1024, 96, (g, w, h) => {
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

export const trilhas = () => textura(1024, 640, (g, w, h) => {
  g.fillStyle = "#2c6b3f"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#57a066"; g.lineWidth = 4;
  for (let i = 0; i < 46; i++) {
    const x = (i * 211) % w, y = (i * 97) % h, d = 60 + (i * 53) % 190;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + d, y); g.lineTo(x + d + 40, y + 40); g.lineTo(x + d + 40, y + 40 + d / 2); g.stroke();
    g.fillStyle = "#d8c98a"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
  }
});

export const escrito = (texto, fundo, cor, w = 512, h = 128) => textura(w, h, (g) => {
  g.fillStyle = fundo; g.fillRect(0, 0, w, h);
  g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle";
  let corpo = h * .6;
  do { g.font = `600 ${corpo}px Gabarito, sans-serif`; corpo -= 4; } while (g.measureText(texto).width > w * .84);
  g.fillText(texto, w / 2, h / 2);
});

/**
 * montar(kit) cria as peças e devolve as medidas do enquadramento:
 * largo e alto (console montado), abre (altura extra ao desmontar), centro e sobe (altura do olhar).
 */
export function criarModelo(canvas, montar, { aoTocar }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 200);
  cena.add(new HemisphereLight("#ffffff", "#8b8f98", 2.2));
  const sol = new DirectionalLight("#fff4e0", 2.8); sol.position.set(-6, 12, 8); cena.add(sol);
  const contra = new DirectionalLight("#cfe0ff", 1.2); contra.position.set(8, 4, -8); cena.add(contra);

  const modelo = new Group(); cena.add(modelo);
  const mat = (cor, extra = {}) => new MeshStandardMaterial({ color: cor, roughness: .65, ...extra });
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
  // Chip com pernas e o nome escrito em cima.
  const chip = (placa, nome, w, x, z, peca, d = .55) => {
    const g = new Group(); g.position.set(x, .04, z); placa.add(g);
    caixa(g, w, .2, d, mat("#1a1b1e"), 0, .16, 0, peca);
    const topo = mat("#ffffff", { map: escrito(nome, "#1a1b1e", "#e8ecef", 512, Math.round(512 * d / w)) });
    caixa(g, w * .98, .01, d * .96, topo, 0, .266, 0, peca);
    const n = Math.round(w / .16), pinos = mat("#c9ced6", { metalness: .7, roughness: .35 });
    for (let i = 0; i < n; i++) [-1, 1].forEach((l) => caixa(g, .06, .16, .06, pinos, (i - (n - 1) / 2) * .15, .08, l * (d / 2 + .035), peca));
  };
  const capacitor = (placa, x, z, r, h, peca = "capacitores") => {
    por(placa, new CylinderGeometry(r, r, h, 24), mat("#2b3a55"), x, .04 + h / 2, z, peca);
    por(placa, new CylinderGeometry(r * .92, r * .92, .02, 24), mat("#c9ced6", { metalness: .6, roughness: .3 }), x, .05 + h, z, peca);
  };

  // Nas peças abaixo, y é a base e não o meio.
  const metal = () => mat("#b4bac3", { metalness: .55, roughness: .4 });
  const ouro = () => mat("#d9b44a", { metalness: .8, roughness: .3 });
  const bloco = (pai, w, h, d, m, x, y, z, peca) => caixa(pai, w, h, d, m, x, y + h / 2, z, peca);
  const tubo = (pai, r, h, m, x, y, z, peca, r2 = r) => por(pai, new CylinderGeometry(r, r2, h, 40), m, x, y + h / 2, z, peca);
  // Forma vista de cima com altura h. A quina arredonda as bordas.
  const laje = (pai, forma, h, m, x, y, z, peca, quina = 0) => {
    const geo = new ExtrudeGeometry(forma, { depth: h - quina * 2, bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelOffset: -quina, bevelSegments: 2, curveSegments: 24 });
    geo.translate(0, 0, quina); geo.rotateX(-Math.PI / 2);
    return por(pai, geo, m, x, y, z, peca);
  };
  // Base do console: fundo e paredes, aberta em cima.
  const bandeja = (pai, w, d, r, h, m, z = 0) => {
    laje(pai, redondo(w, d, r), .14, m, 0, 0, z);
    laje(pai, comFuros(redondo(w, d, r), redondo(w - .32, d - .32, Math.max(.02, r - .16))), h - .14, m, 0, .14, z);
  };
  const placaVerde = (pai, w, d, x, z) => caixa(pai, w, .08, d, mat("#ffffff", { map: trilhas(), roughness: .5 }), x, 0, z);
  // Caixa de metal contra interferência, com janelas e furinhos de ventilação.
  const blindagem = (pai, w, d, alto, ...janelas) => {
    laje(pai, comFuros(redondo(w, d, .15), ...janelas), .06, metal(), 0, alto, 0);
    laje(pai, comFuros(redondo(w, d, .15), redondo(w - .12, d - .12, .1)), alto, metal(), 0, 0, 0);
  };
  const furinhos = (pai, n, x, y, z, passo = .8) => { for (let i = 0; i < n; i++) tubo(pai, .09, .02, mat("#5b616b"), x + i * passo, y, z); };
  // Encaixe do cartucho, com os contatos dourados.
  const encaixe = (placa, w, x, z, peca = "encaixe") => {
    bloco(placa, w, .75, .7, mat("#3b3d45"), x, .04, z, peca);
    bloco(placa, w - .3, .02, .26, mat("#0b0b0d"), x, .79, z, peca);
    const n = Math.floor((w - .4) / .2);
    for (let i = 0; i < n; i++) bloco(placa, .09, .03, .2, ouro(), x + (i - (n - 1) / 2) * .2, .8, z, peca);
  };
  const adesivo = (pai, w, h, d, mapa, x, y, z, peca) => bloco(pai, w, h, d, mat("#ffffff", { map: mapa }), x, y, z, peca);

  const medidas = montar({ camada, por, caixa, mat, chip, capacitor, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, blindagem, furinhos, encaixe, adesivo });

  // ---------- Movimento ----------
  let giro = -.5, abertura = 0, meta = 0, destaque = null, sujo = true, arrasto = null;
  let brilho = 0;
  // Voo da câmera: 0 mostra o console inteiro, 1 está perto da peça escolhida.
  let voo = 0;
  const LARANJA = mat("#ff9d00").color;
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
    const alto = medidas.alto + medidas.abre * abertura, largo = medidas.largo;
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(alto / 2 / meia, largo / 2 / (meia * camera.aspect)) + 3;
    const centro = medidas.centro + medidas.sobe * abertura, elev = .5;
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

  function destacar(peca, tinta) {
    destaque = peca;
    // As outras peças ficam transparentes para a escolhida aparecer.
    modelo.traverse((m) => {
      if (!m.isMesh) return;
      const dela = m.userData.peca === peca;
      m.material.transparent = !!peca && !dela;
      m.material.opacity = peca && !dela ? .13 : 1;
      m.material.depthWrite = !peca || dela;
      // tinta muda a cor da peça (plástico amarelado); sem ela, a peça brilha em laranja.
      m.userData.cor ??= m.material.color.clone();
      m.material.color.copy(m.userData.cor);
      if (peca && dela) tinta ? m.material.color.set(tinta) : m.material.color.lerp(LARANJA, .45);
      m.material.emissive.set(peca && dela && !tinta ? LARANJA : "#000000");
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
