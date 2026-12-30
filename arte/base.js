// Fotografa uma maquete em 3D e transforma a foto em pixel art.
import * as T from "three";
import { criarKit } from "../pecas.js";
import { reflexos } from "../modelo3d.js";
export { T };

export const acaso = (n) => { const v = Math.sin(n * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };

export function tela(w, h, desenhar) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenhar?.(c.getContext("2d", { willReadFrequently: true }), w, h);
  return c;
}
export function textura(w, h, desenhar) {
  const t = new T.CanvasTexture(tela(w, h, desenhar)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export const imagem = (svg) => new Promise((ok, erro) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = erro;
  i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});

let renderer;
function abrir() {
  if (renderer) return;
  renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.toneMapping = T.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.setPixelRatio(1); renderer.setClearColor(0, 0);
}

/**
 * Cena vazia com luz e câmera. Cada objeto criado aqui ganha contorno próprio; traco é a grossura dele em pixels, e 0 é sem contorno.
 * sol: [cor, força, [x, y, z]]. ceu: [cor de cima, cor de baixo, força]. contra: luz de trás, que recorta os objetos do fundo.
 */
export function maquete({ sol, ceu, contra, pontos = [], reflexo = {}, sombra = 3 }) {
  abrir();
  const cena = new T.Scene();
  cena.environment = reflexos(renderer, reflexo); cena.environmentIntensity = reflexo.forca ?? .5;
  cena.add(new T.HemisphereLight(...ceu));
  const luz = new T.DirectionalLight(sol[0], sol[1]); luz.position.set(...sol[2]); luz.castShadow = true;
  luz.shadow.mapSize.set(4096, 4096); luz.shadow.radius = sombra; luz.shadow.bias = -.0005; luz.shadow.normalBias = .05;
  Object.assign(luz.shadow.camera, { left: -46, right: 46, top: 34, bottom: -34, near: 1, far: 120 }); luz.shadow.camera.updateProjectionMatrix();
  cena.add(luz, luz.target);
  if (contra) { const l = new T.DirectionalLight(contra[0], contra[1]); l.position.set(...contra[2]); cena.add(l); }
  pontos.forEach(([cor, forca, x, y, z, alcance]) => { const p = new T.PointLight(cor, forca, alcance, 1.6); p.position.set(x, y, z); cena.add(p); });
  const objeto = (x = 0, y = 0, z = 0, { giro = 0, esc = 1, traco = 1, ordem } = {}) => {
    const g = new T.Group(); g.position.set(x, y, z); if (ordem) g.rotation.order = ordem; g.rotation.y = giro; g.scale.setScalar(esc); g.userData.traco = traco; cena.add(g);
    return g;
  };
  return { cena, objeto, k: criarKit(new T.Group()) };
}

// ---------- De 3D para pixel art ----------

const VERTICE = `varying vec3 n; varying float z;
void main() { mat4 m = modelViewMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix;
  #endif
  vec4 v = m * vec4(position, 1.); n = mat3(m) * normal; z = -v.z; gl_Position = projectionMatrix * v; }`;
const leitura = (id, normal) => new T.ShaderMaterial({
  uniforms: { id: { value: id / 255 } }, vertexShader: VERTICE, side: T.DoubleSide,
  fragmentShader: `uniform float id; varying vec3 n; varying float z; void main() { ${normal
    ? "gl_FragColor = vec4(normalize(gl_FrontFacing ? n : -n) * .5 + .5, 1.);"
    : "float d = floor(z * 256.); gl_FragColor = vec4(id, floor(d / 256.) / 255., mod(d, 256.) / 255., 1.);"} }`,
});

/** Devolve um canvas de w x h pixels, transparente onde não há objeto. */
export function pixelar(cena, camera, w, h, { contorno = [18, 15, 50], amostras = 4 } = {}) {
  const X = amostras;
  renderer.setSize(w * X, h * X, false); renderer.render(cena, camera);
  const grande = tela(w * X, h * X, (g) => g.drawImage(renderer.domElement, 0, 0)).getContext("2d").getImageData(0, 0, w * X, h * X).data;

  // Segunda e terceira fotos: de que objeto é cada pixel, a que distância está e para onde a face aponta.
  const ler = (normal) => {
    const guardados = [];
    cena.children.forEach((obj, i) => obj.traverse((m) => {
      if (!m.isMesh || !m.visible) return;
      guardados.push([m, m.material]);
      if (m.material.transparent || m.userData.colado) m.visible = false; else m.material = leitura(i + 1, normal);
    }));
    const alvo = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }), b = new Uint8Array(w * h * 4);
    renderer.setRenderTarget(alvo); renderer.clear(); renderer.render(cena, camera); renderer.readRenderTargetPixels(alvo, 0, 0, w, h, b);
    renderer.setRenderTarget(null); alvo.dispose();
    guardados.forEach(([m, mat]) => { m.material = mat; m.visible = true; });
    return b;
  };
  const ids = ler(false), nor = ler(true), traco = [0, ...cena.children.map((o) => o.userData.traco ?? 0)];
  const pos = (x, y) => ((h - 1 - y) * w + x) * 4, dentro = (x, y) => x >= 0 && y >= 0 && x < w && y < h;
  const dist = (i) => (ids[i] ? ids[i + 1] + ids[i + 2] / 256 : 999);
  const redor = []; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const r = Math.hypot(a, b); if (r && r < 3.3) redor.push([a, b, r < 1.1 ? 1 : r < 2.3 ? 2 : 3]); }

  return tela(w, h, (g) => {
    const img = g.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = pos(x, y), o = (y * w + x) * 4, id = ids[i], z = dist(i);
      // Contorno: o pixel fica encostado em um objeto que está na frente dele, ou no chão ao lado do objeto.
      const borda = contorno && redor.some(([a, b, r]) => {
        if (!dentro(x + a, y + b)) return false;
        const j = pos(x + a, y + b), q = ids[j];
        return q !== id && traco[q] >= r && (dist(j) < z || !traco[id]);
      });
      if (borda) { d.set([...contorno, 255], o); continue; }
      if (!id) continue;
      let r = 0, v = 0, b = 0, a = 0;
      for (let s = 0; s < X; s++) for (let t = 0; t < X; t++) { const q = ((y * X + s) * w * X + x * X + t) * 4, p = grande[q + 3] / 255; r += grande[q] * p; v += grande[q + 1] * p; b += grande[q + 2] * p; a += p; }
      r /= a || 1; v /= a || 1; b /= a || 1;
      // Linha escura onde uma parte passa na frente de outra, e fio de luz nas quinas salientes.
      let escuro = 1, claro = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (!dentro(x + dx, y + dy)) continue;
        const j = pos(x + dx, y + dy); if (ids[j] !== id) continue;
        const dz = z - dist(j);
        if (dz > .7) { escuro = Math.min(escuro, .5); continue; }
        if (dz < -.7) continue;
        const nx = nor[j] - nor[i], ny = nor[j + 1] - nor[i + 1], nz = nor[j + 2] - nor[i + 2], salto = Math.hypot(nx, ny, nz) / 127.5;
        if (salto < .55) continue;
        const saliente = nx * dx - ny * dy > 0;
        if (saliente) { if (nor[i + 1] > nor[j + 1] + 6 || (Math.abs(nor[i + 1] - nor[j + 1]) <= 6 && dx > 0)) claro = Math.max(claro, .3); } else if (nor[i + 1] <= nor[j + 1]) escuro = Math.min(escuro, .7);
      }
      const f = escuro < 1 ? escuro : 1 + claro * .5, m = escuro < 1 ? 0 : claro * 34;
      d.set([r * f + m, v * f + m, b * f + m, 255], o);
    }
    g.putImageData(img, 0, 0);
  });
}

/** Foto sem contorno. trocar: material usado no lugar do original de cada peça, ou null para esconder a peça. */
export function foto(cena, camera, w, h, trocar) {
  const guardados = [];
  if (trocar) cena.traverse((m) => { if (!m.isMesh) return; guardados.push([m, m.material, m.visible]); const novo = trocar(m); if (novo) m.material = novo; else m.visible = false; });
  renderer.setSize(w * 2, h * 2, false); renderer.render(cena, camera);
  guardados.forEach(([m, mat, v]) => { m.material = mat; m.visible = v; });
  return tela(w, h, (g) => { g.imageSmoothingQuality = "high"; g.drawImage(renderer.domElement, 0, 0, w, h); });
}

// ---------- Paleta ----------

const linear = Float32Array.from({ length: 256 }, (_, i) => (i / 255 <= .04045 ? i / 255 / 12.92 : ((i / 255 + .055) / 1.055) ** 2.4));
const oklab = (r, g, b) => {
  const R = linear[r], G = linear[g], B = linear[b];
  const l = Math.cbrt(.4122214708 * R + .5363325363 * G + .0514459929 * B), m = Math.cbrt(.2119034982 * R + .6806995451 * G + .1073969566 * B), s = Math.cbrt(.0883024619 * R + .2817188376 * G + .6299787005 * B);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .8086757660 * s];
};
export const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

/** Reduz as imagens a poucas cores, escolhidas entre as mais usadas, com pontilhado entre um tom e outro. */
export function reduzir(telas, cores = 64, ponto = .03) {
  const dados = telas.map((c) => c.getContext("2d").getImageData(0, 0, c.width, c.height)), am = [];
  dados.forEach(({ data: d, width: w }) => { for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 127 && ((i / 4) % w + Math.floor(i / 4 / w)) % 2) am.push([...oklab(d[i], d[i + 1], d[i + 2]), d[i], d[i + 1], d[i + 2]]); });
  // Corte pela mediana, dividindo sempre o grupo mais espalhado, e alguns passos de ajuste.
  let grupos = [am];
  while (grupos.length < cores) {
    let melhor = -1, qual = 0, eixo = 0;
    grupos.forEach((q, n) => { if (q.length < 2) return; for (let e = 0; e < 3; e++) { let a = Infinity, b = -Infinity; for (const p of q) { if (p[e] < a) a = p[e]; if (p[e] > b) b = p[e]; } const nota = (b - a) * (e ? 1.5 : 1) * q.length ** .28; if (nota > melhor) { melhor = nota; qual = n; eixo = e; } } });
    const q = grupos[qual].sort((a, b) => a[eixo] - b[eixo]), alvo = (q[0][eixo] + q[q.length - 1][eixo]) / 2; let meio = q.findIndex((p) => p[eixo] > alvo); if (meio < 1) meio = q.length >> 1;
    grupos.splice(qual, 1, q.slice(0, meio), q.slice(meio));
  }
  const media = (q) => q[0].map((_, e) => q.reduce((s, p) => s + p[e], 0) / q.length);
  let centros = grupos.map(media);
  const perto = (l, a, b) => { let m = 9, n = 0; for (let c = 0; c < centros.length; c++) { const q = centros[c], e = (q[0] - l) ** 2 + (q[1] - a) ** 2 * 2.2 + (q[2] - b) ** 2 * 2.2; if (e < m) { m = e; n = c; } } return n; };
  for (let v = 0; v < 6; v++) { const n = centros.map(() => []); am.forEach((p, i) => { if (i % 3 === v % 3) n[perto(p[0], p[1], p[2])].push(p); }); centros = n.map((q, c) => (q.length ? media(q) : centros[c])); }
  dados.forEach((img, t) => {
    const { data: d, width: w } = img;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) { d.fill(0, i, i + 4); continue; }
      const x = (i / 4) % w, y = Math.floor(i / 4 / w), [l, a, b] = oklab(d[i], d[i + 1], d[i + 2]), c = centros[perto(l + (BAYER[y % 4][x % 4] / 15 - .5) * ponto, a, b)];
      d[i] = c[3]; d[i + 1] = c[4]; d[i + 2] = c[5]; d[i + 3] = 255;
    }
    telas[t].getContext("2d").putImageData(img, 0, 0);
  });
  return telas;
}
