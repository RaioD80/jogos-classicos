// Peças, materiais e texturas usados para montar os consoles em 3D.
// Medidas: x para a direita, y para cima, z para a frente. Em todas as peças, y é a base.
import {
  Group, Mesh, InstancedMesh, Object3D, Matrix4, BoxGeometry, CylinderGeometry, ExtrudeGeometry, LatheGeometry, TubeGeometry, PlaneGeometry, Shape, CatmullRomCurve3,
  MeshBasicMaterial, MeshStandardMaterial, CanvasTexture, SRGBColorSpace, RepeatWrapping, Vector2, Vector3, RoundedBoxGeometry, mergeGeometries,
} from "./lib/three.js";
import { pintarCena } from "./tela.js";
export { Group, Shape, Vector3 };

export const sorteio = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

// ---------- Formas ----------

export function redondo(w, d, r, x = 0, z = 0) {
  const s = new Shape(), a = x - w / 2, b = -z - d / 2, c = a + w, e = b + d, q = Math.PI / 2;
  s.moveTo(a + r, b); s.lineTo(c - r, b); s.absarc(c - r, b + r, r, -q, 0); s.lineTo(c, e - r); s.absarc(c - r, e - r, r, 0, q);
  s.lineTo(a + r, e); s.absarc(a + r, e - r, r, q, 2 * q); s.lineTo(a, b + r); s.absarc(a + r, b + r, r, 2 * q, 3 * q);
  return s;
}
export function trapezio(w, d, r) { const s = new Shape(), a = w / 2, b = d / 2, i = d * .22; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a - i * .2, -b + r); s.lineTo(a - i, b - r); s.quadraticCurveTo(a - i - .03, b, a - i - r, b); s.lineTo(-a + i + r, b); s.quadraticCurveTo(-a + i + .03, b, -a + i, b - r); s.lineTo(-a + i * .2, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; }
export function circulo(r, x = 0, z = 0) { const s = new Shape(); s.absarc(x, -z, r, 0, Math.PI * 2); return s; }
export function curvas(inicio, ...trechos) { const s = new Shape(); s.moveTo(...inicio); trechos.forEach((t) => (t.length > 2 ? s.bezierCurveTo(...t) : s.lineTo(...t))); return s; }
export function comFuros(forma, ...furos) { forma.holes.push(...furos); return forma; }

// Normais com peso: em cada quina, a face maior manda mais. As faces planas ficam planas e só a quina brilha.
// A geometria não tem índice: cada 3 pontos são um triângulo.
function alisar(g, limite = .75) {
  const p = g.attributes.position.array, n = p.length / 9, cosLim = Math.cos(limite);
  const nx = new Float32Array(n), ny = new Float32Array(n), nz = new Float32Array(n), plano = new Array(n), areas = new Map(), cantos = new Map();
  for (let f = 0; f < n; f++) {
    const i = f * 9, ax = p[i + 3] - p[i], ay = p[i + 4] - p[i + 1], az = p[i + 5] - p[i + 2], bx = p[i + 6] - p[i], by = p[i + 7] - p[i + 1], bz = p[i + 8] - p[i + 2];
    let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx;
    const a = Math.hypot(x, y, z) || 1e-9; x /= a; y /= a; z /= a;
    nx[f] = x; ny[f] = y; nz[f] = z;
    const k = `${Math.round(x * 200)},${Math.round(y * 200)},${Math.round(z * 200)},${Math.round((x * p[i] + y * p[i + 1] + z * p[i + 2]) * 200)}`;
    plano[f] = k; areas.set(k, (areas.get(k) ?? 0) + a);
    for (let c = 0; c < 3; c++) { const q = `${Math.round(p[i + c * 3] * 4e3)},${Math.round(p[i + c * 3 + 1] * 4e3)},${Math.round(p[i + c * 3 + 2] * 4e3)}`; const l = cantos.get(q); if (l) l.push(f); else cantos.set(q, [f]); }
  }
  const peso = Float32Array.from(plano, (k) => areas.get(k)), s = g.attributes.normal.array;
  for (let f = 0; f < n; f++) for (let c = 0; c < 3; c++) {
    const i = f * 9 + c * 3, vistos = new Set();
    let x = 0, y = 0, z = 0;
    const vizinhos = cantos.get(`${Math.round(p[i] * 4e3)},${Math.round(p[i + 1] * 4e3)},${Math.round(p[i + 2] * 4e3)}`);
    for (const o of vizinhos) {
      if (vistos.has(plano[o]) || nx[f] * nx[o] + ny[f] * ny[o] + nz[f] * nz[o] < cosLim) continue;
      vistos.add(plano[o]); x += nx[o] * peso[o]; y += ny[o] * peso[o]; z += nz[o] * peso[o];
    }
    // Triângulo sem área, de pontos em linha reta: fica com a direção de um vizinho. Sem direção, ele vira um pontinho branco na tela.
    if (!x && !y && !z) { const o = vizinhos.find((v) => nx[v] || ny[v] || nz[v]); if (o === undefined) y = 1; else { x = nx[o]; y = ny[o]; z = nz[o]; } }
    const t = Math.hypot(x, y, z); s[i] = x / t; s[i + 1] = y / t; s[i + 2] = z / t;
  }
  return g;
}

const gCaixa = (w, h, d, r = Math.min(.05, w * .3, h * .3, d * .3)) =>
  (r < .013 ? new BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, r > .07 ? 4 : 1, Math.min(r, w * .49, h * .49, d * .49))).translate(0, h / 2, 0);

// Forma vista de cima com altura h. A quina arredonda as bordas de cima e de baixo.
const gLaje = (forma, h, quina, voltas = quina > .1 ? 5 : 2) => {
  const g = new ExtrudeGeometry(forma, { depth: h - quina * 2, bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelOffset: -quina, bevelSegments: voltas, curveSegments: 20 });
  return alisar(g.translate(0, 0, quina).rotateX(-Math.PI / 2));
};
// Perfil de lado, em pontos [z, y], esticado na largura.
const gPerfil = (pontos, larg, quina = .05) => {
  const s = new Shape(); pontos.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  const g = new ExtrudeGeometry(s, { depth: larg - quina * 2, bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelOffset: -quina, bevelSegments: quina > .1 ? 5 : 2 });
  return alisar(g.translate(0, 0, quina - larg / 2).rotateY(-Math.PI / 2));
};
// Cilindro com a borda de cima arredondada. Nos furinhos, que são centenas, a curva não apareceria: a borda é reta.
const gTubo = (r, h, r2 = r, quina = Math.min(.04, r * .3, h * .3)) => {
  const p = [new Vector2(0, 0), new Vector2(r2, 0)];
  if (quina < .013) p.push(new Vector2(r, h));
  else for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2; p.push(new Vector2(r - quina + Math.cos(a) * quina, h - quina + Math.sin(a) * quina)); }
  p.push(new Vector2(0, h));
  return alisar(new LatheGeometry(p, r > .5 ? 64 : r > .2 ? 32 : r > .1 ? 18 : 12).toNonIndexed());
};

// ---------- Texturas ----------

export function textura(w, h, desenhar) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  desenhar(c.getContext("2d"), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Quadrado de bordas esfumadas. A conta é feita ponto a ponto porque o Safari não tem o desfoque do canvas. */
export function esfumado(lado, borda, desfoque, cor) {
  // Quanto do quadrado chega a cada ponto da linha: a integral da curva normal.
  const erf = (x) => Math.sign(x) * Math.sqrt(1 - Math.exp(-x * x * 4 / Math.PI));
  const linha = Array.from({ length: lado }, (_, i) => (erf((i + .5 - borda) / desfoque / Math.SQRT2) + erf((lado - borda - i - .5) / desfoque / Math.SQRT2)) / 2);
  return textura(lado, lado, (g) => {
    g.fillStyle = cor; g.fillRect(0, 0, lado, lado);
    const imagem = g.getImageData(0, 0, lado, lado);
    for (let i = 0; i < lado * lado; i++) imagem.data[i * 4 + 3] = 255 * linha[i % lado] * linha[Math.floor(i / lado)];
    g.putImageData(imagem, 0, 0);
  });
}

const FONTE = "Gabarito, system-ui, sans-serif";

// Papel do cartucho ou do disco: a cena do jogo com uma faixa de título.
export const rotulo = (w, h, cena, t, { titulo, fundo = "#16133a", cor = "#ffffff", borda = "#f4f0e4", faixa = .24 } = {}) => textura(w, h, (g) => {
  const m = Math.round(Math.min(w, h) * .035), f = titulo ? h * faixa : 0;
  g.fillStyle = borda; g.fillRect(0, 0, w, h);
  g.fillStyle = fundo; g.fillRect(m, m, w - m * 2, h - m * 2);
  if (cena) { g.save(); g.beginPath(); g.rect(m, m + f, w - m * 2, h - m * 2 - f); g.clip(); g.translate(m, m + f); pintarCena(g, w - m * 2, h - m * 2 - f, cena, t); g.restore(); }
  if (!titulo) return;
  let corpo = f * .72;
  g.textAlign = "center"; g.textBaseline = "middle";
  do { g.font = `800 ${corpo}px ${FONTE}`; corpo -= 2; } while (g.measureText(titulo).width > w * .86);
  g.fillStyle = cor; g.fillText(titulo, w / 2, m + f * .54);
});

// Nogueira: veios compridos, manchas largas e poros escuros.
export const madeira = (w = 1600, h = 160) => textura(w, h, (g) => {
  const a = sorteio(31), t = g.createLinearGradient(0, 0, w, 0);
  ["#6b3f20", "#8a552b", "#744521", "#935d31", "#6f4222"].forEach((c, i) => t.addColorStop(i / 4, c));
  g.fillStyle = t; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 230; i++) {
    const y = a() * h, f = a() * 6, o = 2 + a() * 7, x0 = a() * w * .7, l = w * (.2 + a() * .8);
    g.strokeStyle = ["#3a1f0d", "#a86c3a", "#4e2b14", "#c08552"][Math.floor(a() * 4)]; g.globalAlpha = .1 + a() * .34; g.lineWidth = .6 + a() * 2.6;
    g.beginPath(); for (let x = x0; x <= x0 + l; x += 24) g.lineTo(x, y + Math.sin(x * .006 + f) * o + Math.sin(x * .021 + f * 3) * 1.4); g.stroke();
  }
  g.fillStyle = "#24110680";
  for (let i = 0; i < 900; i++) { g.globalAlpha = .2 + a() * .5; g.fillRect(a() * w, a() * h, 6 + a() * 26, .9); }
});

// Rótulo de CD ou DVD: a cena do jogo com o título embaixo.
export const rotuloDisco = (cena, t, titulo, linha, fundo, cor) => textura(1024, 1024, (g, w) => {
  pintarCena(g, w, w, cena, t);
  g.fillStyle = fundo; g.fillRect(0, w * .665, w, w * .24);
  g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle";
  let corpo = 92; do { g.font = `800 ${corpo}px ${FONTE}`; corpo -= 3; } while (g.measureText(titulo).width > w * .7);
  g.fillText(titulo, w / 2, w * .74); g.font = `600 40px ${FONTE}`; g.fillText(linha, w / 2, w * .835);
});

// Placa de circuito: trilhas em feixes, ilhas de solda e números de peça.
const circuito = (w, d, semente, verde, claro) => textura(Math.round(w * 170), Math.round(d * 170), (g, W, H) => {
  const a = sorteio(semente), e = 170;
  g.fillStyle = verde; g.fillRect(0, 0, W, H);
  g.globalAlpha = .5; g.fillStyle = claro;
  for (let i = 0; i < w * d * .5; i++) { g.beginPath(); g.roundRect(a() * W, a() * H, (.3 + a() * 1.1) * e, (.2 + a() * .7) * e, 14); g.fill(); }
  g.globalAlpha = 1; g.lineJoin = "round"; g.lineCap = "round";
  const ilhas = [];
  for (let i = 0; i < w * d * 1.5; i++) {
    // Cada feixe leva de 2 a 7 trilhas paralelas, com uma dobra em 45 graus.
    const n = 2 + Math.floor(a() * 6), x = a() * W, y = a() * H, l1 = (.3 + a() * 1.6) * e, l2 = (.2 + a() * 1) * e, dx = a() > .5 ? 1 : -1, dy = a() > .5 ? 1 : -1, deitado = a() > .4, dob = 20 + a() * 60;
    g.lineWidth = 3.2; g.strokeStyle = a() > .3 ? claro : "#56906a";
    for (let k = 0; k < n; k++) {
      const o = k * 9; let p;
      if (deitado) p = [[x, y + o], [x + dx * (l1 - o * dy * .4), y + o], [x + dx * (l1 + dob - o * dy * .4), y + o + dy * dob], [x + dx * (l1 + dob - o * dy * .4), y + o + dy * (dob + l2)]];
      else p = [[x + o, y], [x + o, y + dy * (l1 - o * dx * .4)], [x + o + dx * dob, y + dy * (l1 + dob - o * dx * .4)], [x + o + dx * (dob + l2), y + dy * (l1 + dob - o * dx * .4)]];
      g.beginPath(); p.forEach(([u, v]) => g.lineTo(u, v)); g.stroke();
      if (a() > .5) ilhas.push(p[0]); if (a() > .5) ilhas.push(p[3]);
    }
  }
  for (let i = 0; i < w * d * 5; i++) ilhas.push([a() * W, a() * H]);
  ilhas.forEach(([u, v]) => { g.fillStyle = "#cfc49a"; g.beginPath(); g.arc(u, v, 5.4, 0, 7); g.fill(); g.fillStyle = "#1c2a20"; g.beginPath(); g.arc(u, v, 2.2, 0, 7); g.fill(); });
  g.fillStyle = "#e4eadf"; g.font = `600 17px ${FONTE}`;
  for (let i = 0; i < w * d * .8; i++) g.fillText("RCQDL"[Math.floor(a() * 5)] + Math.floor(a() * 90 + 1), a() * W, a() * H);
});

const RUIDO = `varying vec3 vPos;
float acaso(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(acaso(i), acaso(i + vec3(1, 0, 0)), f.x), mix(acaso(i + vec3(0, 1, 0)), acaso(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(acaso(i + vec3(0, 0, 1)), acaso(i + vec3(1, 0, 1)), f.x), mix(acaso(i + vec3(0, 1, 1)), acaso(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`;

// Superfície com granulado fino e brilho irregular, como plástico e metal de verdade.
// escala: grãos por unidade em cada eixo. forca: quanto o grão desvia a luz.
function comGrao(m, escala, forca) {
  const e = `vec3(${escala.map((v) => v.toFixed(1)).join()})`;
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPos;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPos = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + RUIDO)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor *= .92 + .16 * ruido(vPos * 1.3);")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 q = vPos * ${e}; float perto = 1. - smoothstep(.35, 1.4, length(fwidth(q)) * .6);
          normal = normalize(normal + (vec3(ruido(q), ruido(q + 19.), ruido(q + 43.)) - .5) * ${forca.toFixed(3)} * perto); }`);
  };
  const chave = `${e}${forca}`;
  m.customProgramCacheKey = () => chave;
  return m;
}

export function criarKit(modelo) {
  const camadas = [], alvos = [], variantes = new Map(), ferramenta = new Object3D();

  // ---------- Materiais ----------
  // Pedir o mesmo material de novo devolve o mesmo objeto, e as peças iguais são desenhadas juntas.
  const guardar = (fazer) => { const feitos = new Map(); return (...a) => { const k = a.join(); if (!feitos.has(k)) feitos.set(k, fazer(...a)); return feitos.get(k); }; };
  const plastico = guardar((color, roughness = .5, forca = .11) => comGrao(new MeshStandardMaterial({ color, roughness }), [24, 24, 24], forca));
  const liso = guardar((color, roughness = .3) => new MeshStandardMaterial({ color, roughness }));
  const borracha = guardar((color) => new MeshStandardMaterial({ color, roughness: .95 }));
  const metal = guardar((color = "#c3c7cd", roughness = .36) => comGrao(new MeshStandardMaterial({ color, roughness, metalness: 1 }), [3, 46, 46], .1));
  // Prateado de frente: metade metal, para não ficar preto quando não há nada claro para refletir.
  const prateado = guardar((color = "#c9ccd1", roughness = .32) => new MeshStandardMaterial({ color, roughness, metalness: .5 }));
  const ouro = guardar(() => new MeshStandardMaterial({ color: "#e3b04b", roughness: .28, metalness: 1 }));
  const luz = guardar((color, forca = .8) => new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: forca, roughness: .3 }));
  const estampa = (map, roughness = .45) => new MeshStandardMaterial({ map, roughness });
  // Plástico que deixa ver o que há dentro. opacity: de 0, vidro, a 1, fechado.
  const translucido = guardar((color, opacity = .4, roughness = .16) => new MeshStandardMaterial({ color, opacity, roughness, transparent: true, depthWrite: false }));

  // Uma cópia do material por peça, para destacar só ela.
  const daPeca = (m, peca) => {
    if (!variantes.has(m)) variantes.set(m, new Map());
    const v = variantes.get(m);
    if (!v.has(peca)) {
      const c = v.size ? m.clone() : m;
      c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey;
      c.userData = { peca, cor: c.color.clone(), brilho: c.emissive.clone(), forca: c.emissiveIntensity };
      v.set(peca, c);
    }
    return v.get(peca);
  };
  const materiais = () => [...variantes.values()].flatMap((v) => [...v.values()]);

  // ---------- Montagem ----------
  // y: altura com o console montado. sobe: quanto ela se afasta ao desmontar. nome: etiqueta mostrada ao lado.
  // frente: quanto vem para a frente. mover(v, total): outro caminho, [x, y, z], de 0 a 1. total também conta o tempo em que o console deita. solta: suporte, que não deita com o console.
  const camada = (y, sobe, { frente = 0, nome = "", mover = null, solta = false } = {}) => { const g = new Group(); g.position.y = y; modelo.add(g); camadas.push({ g, y, sobe, frente, nome, mover, solta }); return g; };
  const marcar = (pai, m, x, y, z, peca) => {
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
    if (peca) { m.userData.peca = peca; alvos.push(m); }
    pai.add(m); return m;
  };
  const por = (pai, geo, m, x = 0, y = 0, z = 0, peca = null) => marcar(pai, new Mesh(geo, daPeca(m, peca)), x, y, z, peca);
  // Muitas cópias da mesma peça desenhadas de uma vez. lista: [x, y, z, giro, giroX, giroZ, tamanho].
  const repetir = (pai, geo, m, lista, peca = null) => {
    const i = new InstancedMesh(geo, daPeca(m, peca), lista.length);
    lista.forEach(([x, y, z, giro = 0, gx = 0, gz = 0, t = 1], k) => { ferramenta.position.set(x, y, z); ferramenta.rotation.set(gx, giro, gz, "YXZ"); ferramenta.scale.setScalar(t); ferramenta.updateMatrix(); i.setMatrixAt(k, ferramenta.matrix); });
    return marcar(pai, i, 0, 0, 0, peca);
  };
  const caixa = (pai, w, h, d, m, x, y, z, peca, r) => por(pai, gCaixa(w, h, d, r), m, x, y, z, peca);
  const tubo = (pai, r, h, m, x, y, z, peca, r2, quina) => por(pai, gTubo(r, h, r2, quina), m, x, y, z, peca);
  const laje = (pai, forma, h, m, x, y, z, peca, quina = .02, voltas) => por(pai, gLaje(forma, h, quina, voltas), m, x, y, z, peca);
  const perfil = (pai, pontos, larg, m, x, y, z, peca, quina) => por(pai, gPerfil(pontos, larg, quina), m, x, y, z, peca);
  const cabo = (pai, pontos, r, m, peca) => por(pai, new TubeGeometry(new CatmullRomCurve3(pontos.map((p) => new Vector3(...p))), 70, r, 10), m, 0, 0, 0, peca);
  const mola = (pai, r, h, voltas, x, y, z, peca) => cabo(pai, Array.from({ length: voltas * 10 }, (_, i) => [x + Math.cos(i * .628) * r, y + (i / (voltas * 10)) * h, z + Math.sin(i * .628) * r]), .025, metal(), peca);

  // Tinta impressa: a textura é branca e transparente, e a cor vem do material. de: "cima" ou "frente".
  const impresso = (pai, map, w, h, color, x, y, z, { de = "cima", peca = null } = {}) => {
    const m = por(pai, new PlaneGeometry(w, h), new MeshStandardMaterial({ map, color, transparent: true, depthWrite: false, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }), x, y, z, peca);
    if (de === "cima") m.rotation.x = -Math.PI / 2;
    m.castShadow = false;
    return m;
  };
  const letreiro = (pai, texto, alt, color, x, y, z, { de = "cima", peso = 700, espaco = 0, italico = false } = {}) => {
    const k = document.createElement("canvas").getContext("2d"), fonte = `${italico ? "italic " : ""}${peso} 90px ${FONTE}`;
    k.font = fonte; k.letterSpacing = `${espaco}px`;
    const w = Math.ceil(k.measureText(texto).width) + 30;
    const map = textura(w, 110, (g) => { g.font = fonte; g.letterSpacing = `${espaco}px`; g.fillStyle = "#ffffff"; g.textBaseline = "middle"; g.fillText(texto, 12, 58); });
    return impresso(pai, map, alt * w / 110, alt, color, x, y + (de === "cima" ? .004 : 0), z, { de });
  };
  const adesivo = (pai, w, h, d, map, x, y, z, peca) => por(pai, gCaixa(w, h, d, .008), estampa(map), x, y, z, peca);

  // ---------- Partes comuns ----------
  // Carcaça aberta em cima, com pés de borracha.
  const bandeja = (pai, w, d, r, h, m) => {
    laje(pai, redondo(w, d, r), .16, m, 0, .1, 0, null, .05);
    laje(pai, comFuros(redondo(w, d, r), redondo(w - .3, d - .3, Math.max(.03, r - .15))), h - .2, m, 0, .2, 0, null, .02);
    repetir(pai, gTubo(.34, .12), borracha("#1b1b1e"), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (w / 2 - .9), 0, b * (d / 2 - .8)]));
    repetir(pai, gTubo(.17, h * .55, .22), m, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (w / 2 - .6), .2, b * (d / 2 - .55)]));
  };
  const parafusos = (pai, lista, y, peca) => {
    repetir(pai, gTubo(.12, .06, .12, .03), metal("#d6d9de", .3), lista.map(([x, z]) => [x, y, z]), peca);
    [[.13, .025], [.025, .13]].forEach(([w, d]) => repetir(pai, gCaixa(w, .01, d, .002), liso("#2a2c31"), lista.map(([x, z]) => [x, y + .055, z]), peca));
  };
  // Chapa dobrada contra interferência, com janelas e furos de ventilação.
  const blindagem = (pai, w, d, alto, janelas = [], furos = []) => {
    const m = metal("#bfc4ca", .34);
    laje(pai, comFuros(redondo(w, d, .12), ...janelas), .05, m, 0, alto - .05, 0, null, .012);
    laje(pai, comFuros(redondo(w, d, .12), redondo(w - .1, d - .1, .08)), alto - .04, m, 0, 0, 0, null, .005);
    const pontos = furos.flatMap(([x, z, nx, nz, passo = .3]) => Array.from({ length: nx * nz }, (_, i) => [x + (i % nx) * passo, alto - .002, z + Math.floor(i / nx) * passo]));
    if (pontos.length) repetir(pai, gTubo(.09, .006, .09, .001), liso("#23262b", .9), pontos);
    parafusos(pai, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (w / 2 - .25), b * (d / 2 - .25)]), alto);
  };
  // Encaixe de cartucho, com a fenda e os contatos dourados.
  const encaixe = (pai, w, x, z, peca = "encaixe", { alto = .78, fundo = .72, base = .07 } = {}) => {
    const m = plastico("#26272c", .55), f = .24;
    [-1, 1].forEach((l) => { caixa(pai, w, alto, (fundo - f) / 2, m, x, base, z + l * (fundo + f) / 4, peca, .03); caixa(pai, .16, alto, fundo, m, x + l * (w / 2 - .08), base, z, peca, .03); });
    caixa(pai, w - .2, alto * .4, f, liso("#08080a", .9), x, base, z, peca);
    const n = Math.floor((w - .5) / .15), lista = Array.from({ length: n }, (_, i) => x + (i - (n - 1) / 2) * .15);
    repetir(pai, gCaixa(.075, alto * .5, .03, .01), ouro(), lista.flatMap((a) => [[a, base + alto * .44, z - f / 2 + .01], [a, base + alto * .44, z + f / 2 - .01]]), peca);
  };
  // Tomada de controle vista de frente, com pinos.
  const tomada = (pai, w, h, x, y, z, pinos, { peca, corpo = "#17171a", fundo = .1, r = .1 } = {}) => {
    caixa(pai, w, h, fundo, plastico(corpo, .6), x, y, z, peca, r);
    const p = repetir(pai, new CylinderGeometry(.035, .035, .06, 10).rotateX(Math.PI / 2), ouro(), pinos.map(([a, b]) => [x + a, y + h / 2 + b, z + fundo / 2 + .01]), peca);
    p.castShadow = false;
  };

  // Entrada de controle de nove pinos, em D.
  const nove = (pai, x, y, z, peca) => {
    const aro = laje(pai, comFuros(trapezio(1.4, .76, .18), trapezio(1.2, .58, .14)), .08, plastico("#4a4950", .4), x, y, z, peca, .02); aro.rotation.x = Math.PI / 2;
    laje(pai, trapezio(1.24, .62, .16), .04, plastico("#0d0d0f", .6), x, y, z - .02, peca, .01).rotation.x = Math.PI / 2;
    const m = repetir(pai, new CylinderGeometry(.035, .035, .1, 10).rotateX(Math.PI / 2), metal("#e4e7ea", .2), [-.32, -.16, 0, .16, .32].map((a) => [x + a, y + .1, z + .1]).concat([-.24, -.08, .08, .24].map((a) => [x + a, y - .1, z + .1])), peca);
    m.castShadow = false;
  };
  // Disco com o rótulo impresso e o miolo transparente.
  const disco = (pai, r, map, x, y, z, peca = null) => {
    map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(1 / (2 * r), 1 / (2 * r)); map.offset.set(.5, .5);
    laje(pai, comFuros(circulo(r), circulo(r * .125)), .05, liso("#cfd6e2", .12), x, y, z, peca, .01);
    laje(pai, comFuros(circulo(r * .975), circulo(r * .33)), .012, estampa(map, .22), x, y + .05, z, peca, 0);
    laje(pai, comFuros(circulo(r * .31), circulo(r * .29)), .012, metal("#dfe4ec", .12), x, y + .05, z, peca, 0);
  };
  // Leitor óptico: carrinho com a lente, que anda em dois trilhos.
  const leitorOtico = (pai, x, y, z, comp, pecaTrilho, pecaLente) => {
    [-.78, .78].forEach((d) => { tubo(pai, .075, comp, metal("#dfe3e8", .14), x + comp / 2, y + .1, z + d, pecaTrilho).rotation.z = Math.PI / 2; });
    caixa(pai, 1.3, .22, 1.86, plastico("#2a2b31", .5), x - .1, y + .02, z, pecaTrilho, .06); caixa(pai, 1, .1, 1.1, plastico("#3a3c44", .5), x - .1, y + .22, z, pecaTrilho, .04);
    caixa(pai, .78, .1, .78, plastico("#17181b", .4), x - .12, y + .3, z, pecaLente, .05); [-1, 1].forEach((l) => caixa(pai, .5, .13, .07, ouro(), x - .12, y + .32, z + l * .3, pecaLente, .01));
    tubo(pai, .24, .06, plastico("#0e0f12", .4), x - .12, y + .4, z, pecaLente); tubo(pai, .18, .09, liso("#5f86c9", .03), x - .12, y + .4, z, pecaLente, .18, .08);
  };

  // Placa de circuito com as peças soldadas. Tudo que entra marca o lugar, e espalhar() preenche o resto.
  const placa = (pai, w, d, x = 0, z = 0, { semente = 7, verde = "#1f5c3a", claro = "#2f7a4d", peca = null } = {}) => {
    const T = .07, ocupado = [], a = sorteio(semente * 97);
    const usar = (cx, cz, pw, pd) => ocupado.push([cx - pw / 2, cz - pd / 2, cx + pw / 2, cz + pd / 2]);
    const livre = (cx, cz, r) => ocupado.every(([x1, z1, x2, z2]) => cx + r < x1 || cx - r > x2 || cz + r < z1 || cz - r > z2);
    laje(pai, redondo(w, d, .1), T, plastico("#7f8a55", .6), x, 0, z, peca, .005);
    const face = por(pai, new PlaneGeometry(w - .02, d - .02), new MeshStandardMaterial({ map: circuito(w, d, semente, verde, claro), roughness: .34 }), x, T + .003, z, peca);
    face.rotation.x = -Math.PI / 2; face.castShadow = false;
    const cantos = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => [x + i * (w / 2 - .22), z + j * (d / 2 - .22)]);
    parafusos(pai, cantos, T); cantos.forEach(([i, j]) => usar(i, j, .4, .4));

    // Chip: corpo de resina, pernas dobradas e marcação a laser. lados: 2 (DIP) ou 4 (quadrado).
    const chip = (nome, codigo, cw, cd, cx, cz, pecaChip = peca, lados = 2) => {
      const peca = pecaChip;
      const alto = lados === 4 ? .13 : .2, vao = lados === 4 ? .03 : .09, passo = lados === 4 ? .085 : .15;
      caixa(pai, cw, alto, cd, plastico("#1c1d20", .62, .1), cx, T + vao, cz, peca, .025);
      const s = new Shape(), l = lados === 4 ? .15 : .1;
      if (lados === 4) [[0, .1], [.05, .1], [.08, 0], [l, 0], [l, .025], [.095, .025], [.065, .125], [0, .125]].forEach(([u, v]) => s.lineTo(u, v));
      else [[0, .17], [l, .17], [l, 0], [l - .035, 0], [l - .035, .14], [0, .14]].forEach(([u, v]) => s.lineTo(u, v));
      const e = lados === 4 ? .04 : .06, perna = new ExtrudeGeometry(s, { depth: e, bevelEnabled: false }).translate(0, 0, -e / 2), lista = [];
      const fila = (comp, meio, giro, eixo) => { const n = Math.floor((comp - .1) / passo); for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * passo; lista.push(eixo === "x" ? [cx + o, T, cz + meio, giro] : [cx + meio, T, cz + o, giro]); } };
      [1, -1].forEach((l2) => fila(cw, l2 * (cd / 2 - .01), -l2 * Math.PI / 2, "x"));
      if (lados === 4) [1, -1].forEach((l2) => fila(cd, l2 * (cw / 2 - .01), l2 > 0 ? 0 : Math.PI, "z"));
      repetir(pai, perna, metal("#d5d8dc", .3), lista, peca);
      const W = Math.round(cw * 220), H = Math.round(cd * 220);
      const map = textura(W, H, (g) => {
        g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle";
        let t = Math.min(H * .46, 90); do { g.font = `700 ${t}px ${FONTE}`; t -= 3; } while (g.measureText(nome).width > W * .8);
        g.fillText(nome, W / 2, codigo ? H * .4 : H / 2);
        if (codigo) { g.globalAlpha = .62; g.font = `500 ${Math.min(t * .5, H * .2, 26)}px ${FONTE}`; g.fillText(codigo, W / 2, H * .4 + t * .72); }
        g.globalAlpha = .35; g.beginPath(); g.arc(Math.min(18, W * .1), H - Math.min(18, H * .16), Math.min(7, H * .06), 0, 7); g.fill();
      });
      const topo = por(pai, new PlaneGeometry(cw, cd), new MeshStandardMaterial({ map, color: "#d3d7da", transparent: true, depthWrite: false, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }), cx, T + vao + alto + .003, cz, peca);
      topo.rotation.x = -Math.PI / 2; topo.castShadow = false;
      usar(cx, cz, cw + .4, cd + .4);
    };
    const capacitor = (cx, cz, r, h, peca = "capacitores", color = "#26324a") => {
      tubo(pai, r, h, plastico(color, .35, .03), cx, T, cz, peca, r, r * .18);
      tubo(pai, r * .82, .012, metal("#dfe2e6", .3), cx, T + h - .004, cz, peca, r * .82, .004);
      [[1.1, .02], [.02, 1.1]].forEach(([u, v]) => caixa(pai, r * u, .004, r * v + (v > 1 ? 0 : .01), liso("#70757d"), cx, T + h + .007, cz, peca, .001));
      const faixa = por(pai, new CylinderGeometry(r + .004, r + .004, h * .82, 10, 1, true, .5, .8), liso("#c9d1dc", .5), cx, T + h * .46, cz, peca); faixa.castShadow = false;
      usar(cx, cz, r * 2 + .12, r * 2 + .12);
    };
    // Regulador de tensão de três pernas, com a aba de metal.
    const regulador = (cx, cz, peca = "regulador", giro = 0) => {
      const g = new Group(); g.position.set(cx, T, cz); g.rotation.y = giro; pai.add(g);
      caixa(g, .56, .5, .22, plastico("#1c1d20", .6, .1), 0, .24, 0, peca, .03);
      laje(g, comFuros(redondo(.56, .8, .03), circulo(.09, 0, -.22)), .06, metal("#cfd3d8", .3), 0, .66, -.13, peca, .008).rotation.x = Math.PI / 2;
      [-.17, 0, .17].forEach((p) => caixa(g, .05, .3, .03, metal(), p, 0, 0, peca, .008));
      usar(cx, cz, .8, .6);
    };
    const transformador = (cx, cz, t, peca) => {
      caixa(pai, t, t * .62, t * .95, plastico("#3b3733", .7), cx, T, cz, peca, .04); caixa(pai, t * .72, t * .74, t * 1.06, plastico("#d8a92a", .4, .04), cx, T + .01, cz, peca, .1);
      caixa(pai, t * .74, t * .2, t * 1.08, liso("#e9e2cf", .5), cx, T + t * .26, cz, peca, .02); usar(cx, cz, t + .1, t * 1.15);
    };
    // Resistores, capacitores cerâmicos e peças miúdas nos lugares livres.
    const espalhar = (n) => {
      const res = [], faixas = [], disco = [], smd = [], pontas = [];
      for (let i = 0; i < n * 14 && res.length + disco.length + smd.length < n; i++) {
        const cx = x + (a() - .5) * (w - .5), cz = z + (a() - .5) * (d - .5), t = a(), r = t < .4 ? .24 : .13;
        if (!livre(cx, cz, r)) continue;
        const giro = a() > .5 ? Math.PI / 2 : 0, cs = Math.cos(giro), sn = -Math.sin(giro);
        usar(cx, cz, r * 2, r * 2);
        if (t < .4) { res.push([cx, T + .06, cz, giro]); [-.07, -.02, .05].forEach((o) => faixas.push([cx + cs * o, T + .06, cz + sn * o, giro])); }
        else if (t < .6) disco.push([cx, T, cz, giro]);
        else { smd.push([cx, T, cz, giro]); [-1, 1].forEach((o) => pontas.push([cx + cs * o * .075, T, cz + sn * o * .075, giro])); }
      }
      if (res.length) {
        repetir(pai, new CylinderGeometry(.052, .052, .26, 12).rotateZ(Math.PI / 2), plastico("#d9bd8c", .4, .03), res); repetir(pai, new CylinderGeometry(.012, .012, .44, 6).rotateZ(Math.PI / 2), metal(), res);
        ["#8a2f1e", "#2b2b2b", "#b5892a"].forEach((c, k) => repetir(pai, new CylinderGeometry(.054, .054, .024, 12).rotateZ(Math.PI / 2), liso(c), faixas.filter((_, i) => i % 3 === k)));
      }
      if (disco.length) repetir(pai, new CylinderGeometry(.1, .1, .06, 18).rotateX(Math.PI / 2).translate(0, .14, 0), plastico("#c98232", .35, .03), disco);
      if (smd.length) { repetir(pai, gCaixa(.12, .06, .085, .008), liso("#8a7a63", .5), smd); repetir(pai, gCaixa(.045, .064, .09, .008), metal("#dfe2e6", .3), pontas); }
    };
    return { chip, capacitor, regulador, transformador, espalhar, usar, livre, sorte: a, T, w, d, x, z };
  };

  // Junta as peças de mesmo material em cada camada, para o celular desenhar menos objetos.
  const soDistancia = new MeshBasicMaterial({ transparent: true, colorWrite: false });
  const fundir = () => {
    modelo.updateMatrixWorld(true);
    const m4 = new Matrix4(), inv = new Matrix4();
    camadas.forEach(({ g }) => {
      const grupos = new Map();
      inv.copy(g.matrixWorld).invert();
      g.traverse((m) => { if (m.isMesh && !m.isInstancedMesh) { const k = m.material.uuid + m.castShadow + !!m.userData.fio; grupos.set(k, [...(grupos.get(k) ?? []), m]); } });
      grupos.forEach((lista) => {
        const { material, castShadow, userData: { peca, fio } } = lista[0];
        const geos = lista.map((m) => {
          const n = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
          if (!material.map && !material.emissiveMap) n.deleteAttribute("uv");
          m.removeFromParent();
          return n.applyMatrix4(m4.multiplyMatrices(inv, m.matrixWorld));
        });
        const junto = new Mesh(mergeGeometries(geos), material);
        junto.castShadow = castShadow; junto.receiveShadow = true; Object.assign(junto.userData, { peca, fio });
        g.add(junto);
        // O plástico transparente não esconde o que está atrás dele, mas a lente precisa saber a que distância ele está.
        if (material.opacity < 1 && !material.map) { const longe = new Mesh(junto.geometry, soDistancia); longe.renderOrder = 1; g.add(longe); }
      });
    });
    alvos.length = 0;
    modelo.traverse((m) => { if (m.isMesh && m.userData.peca) alvos.push(m); });
  };

  return { camadas, alvos, materiais, fundir, camada, por, repetir, caixa, tubo, laje, perfil, cabo, mola, letreiro, impresso, adesivo, bandeja, parafusos, blindagem, encaixe, tomada, nove, disco, leitorOtico, placa, plastico, liso, borracha, metal, prateado, ouro, luz, estampa, translucido, gCaixa, gTubo };
}

// Mancha escura onde um objeto encosta na mesa.
export const contato = () => esfumado(256, 46, 20, "#3a2408");
