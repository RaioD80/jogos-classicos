// Ferramentas para modelar em 3D e transformar o resultado em pixel art.
import * as T from "three";
export { T };

export const cor = (c, o = {}) => new T.MeshLambertMaterial({ color: c, ...o });

// ---------- Formas (x para a direita, y para cima, z para a frente; y é a base da peça) ----------

export function por(pai, geo, material, x = 0, y = 0, z = 0, { rx = 0, ry = 0, rz = 0, plano = false, colado = false } = {}) {
  const m = new T.Mesh(geo, typeof material === "string" ? cor(material) : material);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.userData = { plano, colado }; // plano: contorna cada face. colado: adesivo, sem contorno próprio.
  m.castShadow = m.receiveShadow = true;
  pai.add(m);
  return m;
}
export const caixa = (pai, w, h, d, c, x = 0, y = 0, z = 0, o) => por(pai, new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, { plano: true, ...o });
export const cil = (pai, r1, r2, h, c, x = 0, y = 0, z = 0, o) => por(pai, new T.CylinderGeometry(r1, r2, h, 40), c, x, y + h / 2, z, o);

export function redondo(w, d, r) {
  const s = new T.Shape(), a = w / 2, b = d / 2;
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b);
  s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
  return s;
}
// Fatia deitada: a forma vista de cima (y da forma aponta para trás) com altura h.
export function laje(pai, forma, h, c, x = 0, y = 0, z = 0, quina = .1, o) {
  const g = new T.ExtrudeGeometry(forma, { depth: h - quina * 2, bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelOffset: -quina, bevelSegments: 2, curveSegments: 20 });
  g.translate(0, 0, quina); g.rotateX(-Math.PI / 2);
  return por(pai, g, c, x, y, z, o);
}
// Perfil lateral [z, y] esticado na largura.
export function perfil(pai, pontos, larg, c, x = 0, y = 0, z = 0) {
  const s = new T.Shape();
  pontos.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b)));
  const g = new T.ExtrudeGeometry(s, { depth: larg, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(larg / 2, 0, 0);
  return por(pai, g, c, x, y, z, { plano: true });
}

// ---------- Texturas ----------

export function textura(w, h, desenhar) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenhar(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export const imagem = (svg) => new Promise((ok, erro) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = erro;
  i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});
export const adesivo = (pai, w, h, tex, x, y, z, o) =>
  por(pai, new T.PlaneGeometry(w, h), cor("#ffffff", { map: tex, transparent: true }), x, y, z, { colado: true, ...o });
export const texto = (t, c, fonte = "800 100px Gabarito") => {
  const g = document.createElement("canvas").getContext("2d"); g.font = fonte;
  const w = Math.ceil(g.measureText(t).width) + 20;
  const tex = textura(w, 130, (k) => { k.font = fonte; k.fillStyle = c; k.textBaseline = "middle"; k.fillText(t, 10, 68); });
  tex.userData = { prop: w / 130 };
  return tex;
};

export function fio(pai, pontos, r, c) {
  const curva = new T.CatmullRomCurve3(pontos.map((p) => new T.Vector3(...p)));
  return por(pai, new T.TubeGeometry(curva, 60, r, 8), c);
}

// ---------- De 3D para pixel art ----------

const materialId = (grupo, peca, plano) => new T.ShaderMaterial({
  uniforms: { g: { value: grupo / 255 }, p: { value: peca / 255 }, plano: { value: plano ? 1 : 0 } },
  vertexShader: "varying vec3 n; void main(){ n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  fragmentShader: "uniform float g, p, plano; varying vec3 n; void main(){ vec3 q = floor(normalize(n) * 2.5 + 3.); gl_FragColor = vec4(g, p, (plano > .5 ? q.x * 36. + q.y * 6. + q.z : q.y) / 255., 1.); }",
  side: T.DoubleSide,
});

let renderer;
/**
 * Desenha a cena em w x h pixels. Cada filho direto de `cena` com userData.contorno é um objeto com contorno.
 * sombra: direção da luz para a sombra chapada no chão (y = 0), ou null.
 */
export function pixelar(cena, camera, w, h, { sombra = null, contorno = [18, 17, 52], fundo = false, niveis = 0, claro = 1.22, escuro = .62 } = {}) {
  const X = 4;
  renderer ??= new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(w * X, h * X, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setClearColor(0, 0);
  renderer.render(cena, camera);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const k = c.getContext("2d", { willReadFrequently: true });
  k.imageSmoothingQuality = "high"; k.drawImage(renderer.domElement, 0, 0, w, h);
  const img = k.getImageData(0, 0, w, h), d = img.data;

  // Passe de identificação: objeto, peça e direção da face em cada pixel.
  const ler = () => {
    const alvo = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    renderer.setRenderTarget(alvo); renderer.clear(); renderer.render(cena, camera);
    const b = new Uint8Array(w * h * 4); renderer.readRenderTargetPixels(alvo, 0, 0, w, h, b);
    renderer.setRenderTarget(null); alvo.dispose();
    return b;
  };
  const guardados = []; let peca = 0;
  cena.children.forEach((obj, gi) => obj.traverse((m) => {
    if (!m.isMesh) return;
    if (!m.userData.colado) peca = (peca % 250) + 1;
    guardados.push([m, m.material]);
    m.material = materialId(obj.userData.contorno ? gi + 1 : 0, peca, m.userData.plano);
    if (m.userData.colado) m.visible = false;
  }));
  const ids = ler();
  let som = null;
  if (sombra) {
    const [lx, ly, lz] = sombra;
    const achatar = new T.Matrix4().set(1, -lx / ly, 0, 0, 0, 0, 0, 0, 0, -lz / ly, 1, 0, 0, 0, 0, 1);
    cena.matrixAutoUpdate = false; cena.matrix.copy(achatar); cena.updateMatrixWorld(true);
    som = ler();
    cena.matrix.identity(); cena.matrixAutoUpdate = true; cena.updateMatrixWorld(true);
  }
  guardados.forEach(([m, mat]) => { m.material = mat; m.visible = true; });

  const em = (b, x, y, canal) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : b[((h - 1 - y) * w + x) * 4 + canal]);
  const viz = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, g = em(ids, x, y, 0);
    const pinta = (r, v, b, a = 255) => { d[i] = r; d[i + 1] = v; d[i + 2] = b; d[i + 3] = a; };
    const fora = viz.some(([a, b]) => { const o = em(ids, x + a, y + b, 0); return o !== g && (fundo ? g > 0 && o < g : true); });
    if (fora) { pinta(...contorno); continue; }
    if (!g && !fundo) { if (som && em(som, x, y, 3)) pinta(20, 24, 80, 46); else d[i + 3] = 0; continue; }
    d[i + 3] = 255;
    const dif = (a, b) => em(ids, x + a, y + b, 1) !== em(ids, x, y, 1) || em(ids, x + a, y + b, 2) !== em(ids, x, y, 2);
    let f = 1;
    if (g) { if (dif(0, 1) || dif(1, 0)) f = escuro; else if (dif(0, -1) || dif(-1, 0)) f = claro; }
    for (let j = 0; j < 3; j++) {
      let v = d[i + j] * f;
      if (niveis) { const passo = 255 / niveis, bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]][y % 4][x % 4] / 16 - .47; v = Math.round((v + bayer * passo * .3) / passo) * passo; }
      d[i + j] = v;
    }
  }
  k.putImageData(img, 0, 0);
  return c;
}
