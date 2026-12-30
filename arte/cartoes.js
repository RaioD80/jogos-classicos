// Imagem de cada cartão: a caixa do jogo, o console e o controle dentro do mundo do jogo.
import { T, maquete, pixelar, reduzir, tela, textura } from "./base.js";
import { criarKit, redondo } from "../pecas.js";
import * as O from "./objetos.js";
import * as F from "./fundos.js";
import * as CONTROLES from "../controles.js";

const LARGURA = 288, A = 304, U = 29; // tamanho em pixels e largura em unidades da maquete

// ---------- Partes comuns ----------

export async function console3d(g, nome, etiqueta) {
  const { default: { montar } } = await import(`../oficinas/${nome}.js`), kit = criarKit(g), medidas = montar(kit, etiqueta);
  kit.camadas.filter((c) => c.y === 0 && c !== kit.camadas[0]).forEach((c) => c.g.removeFromParent()); // o que fica solto na mesa
  if (nome !== "ps2") return medidas;
  // O PlayStation 2 fica em pé, com o nome lido na horizontal.
  const deitado = new T.Group(); deitado.add(...g.children); g.add(deitado); deitado.rotation.z = Math.PI / 2; deitado.position.set(1, 7.3, 0);
  deitado.traverse((m) => { if (m.geometry?.type === "PlaneGeometry" && m.geometry.parameters.height > 1) m.visible = false; });
  kit.caixa(g, 4.4, .55, 7, O.cor("#2b48b0", .35), 0, 0, 0, null, .12);
  g.updateMatrixWorld(true); const face = new T.Box3().setFromObject(deitado).min.x, nomePs2 = kit.letreiro(g, "PS2", 1.9, "#6f9cff", face - .03, 9.6, 0, { de: "frente", peso: 800, espaco: 8 }); nomePs2.rotation.y = -Math.PI / 2;
  return medidas;
}
export function controle(k, g, nome, opcoes) { CONTROLES[nome]({ ...k, encostar() {} }, g, opcoes); }

/** Foto de um objeto sozinho, com o fundo transparente, para usar na capa da caixa. */
export function retrato(w, h, larg, montar, { olho = [6, 9, 30], alvo = [0, 0, 0] } = {}) {
  const { cena, objeto, k } = maquete({ sol: ["#fff3dc", 3, [-9, 14, 16]], ceu: ["#ffffff", "#b59a8a", 1.3], contra: ["#ffffff", 1.6, [8, 6, -12]] });
  montar(k, objeto(), objeto);
  const alt = larg * h / w, c = new T.OrthographicCamera(-larg / 2, larg / 2, alt / 2, -alt / 2, .1, 200); c.position.set(...olho); c.lookAt(...alvo);
  return pixelar(cena, c, w, h, { amostras: 2, contorno: null });
}
/** Cola um recorte na capa, com um contorno escuro em volta. */
export function colar(c, foto, x, y, w, h = w * foto.height / foto.width, { traco = 9, cor = "#14113d", giro = 0 } = {}) {
  const vulto = tela(foto.width, foto.height, (g) => { g.drawImage(foto, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = cor; g.fillRect(0, 0, foto.width, foto.height); });
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(giro);
  if (traco) for (let a = 0; a < 16; a++) c.drawImage(vulto, -w / 2 + Math.cos(a / 8 * Math.PI) * traco, -h / 2 + Math.sin(a / 8 * Math.PI) * traco, w, h);
  c.drawImage(foto, -w / 2, -h / 2, w, h); c.restore();
}

/** Caixa do jogo: capa e lombada pintadas em canvas. */
export function caixaDoJogo(k, g, { cor, pintar, lombada }) {
  const w = 10.2, h = 14, d = 2.3, liso = O.cor(cor, .38);
  k.caixa(g, w, h, d, liso, 0, 0, 0, null, .12);
  const folha = (a, b, desenhar) => O.pintura(textura(a, b, desenhar), .4);
  k.por(g, new T.PlaneGeometry(w - .2, h - .2), folha(1000, 1380, pintar), 0, h / 2, d / 2 + .02);
  const l = k.por(g, new T.PlaneGeometry(d - .24, h - .2), folha(206, 1380, lombada), -w / 2 - .02, h / 2, 0); l.rotation.y = -Math.PI / 2; const r = k.por(g, new T.PlaneGeometry(d - .24, h - .2), l.material, w / 2 + .02, h / 2, 0); r.rotation.y = Math.PI / 2;
}
/** Título em linhas, cada uma ocupando a largura. Cada letra pode ter a sua cor. */
export function titulo(c, linhas, { x, y, larg, fonte, tintas, contorno = "#14113d", traco = .2, folga = .9, torto = 0, sombra = 0 }) {
  c.textBaseline = "alphabetic"; c.lineJoin = "round"; let topo = y, n = 0;
  linhas.forEach(([texto, escala = 1]) => {
    c.font = fonte.replace("{}", 100); const corpo = 100 * larg * escala / c.measureText(texto).width; c.font = fonte.replace("{}", corpo);
    const inicio = x + larg * (1 - escala) / 2, base = topo + corpo * .76; let px = inicio; const letras = [...texto].map((t) => { const l = [t, px, c.measureText(t).width]; px += l[2]; return l; });
    [0, 1].forEach((passo) => letras.forEach(([t, lx, lw], i) => { c.save(); c.translate(lx + lw / 2, base + (torto ? (i % 2 ? 1 : -1) * corpo * .03 * torto : 0)); c.rotate(torto * (i % 2 ? .05 : -.05)); c.textAlign = "center";
      if (!passo) { c.strokeStyle = contorno; c.lineWidth = corpo * traco; if (sombra) { c.strokeText(t, 0, corpo * sombra); } c.strokeText(t, 0, 0); } else { c.fillStyle = tintas[(n + i) % tintas.length]; c.fillText(t, 0, 0); } c.restore(); }));
    n += texto.length; topo += corpo * folga;
  });
  return topo;
}
/** Título na lombada, escrito de cima para baixo. */
export const lombada = (cor, texto, tinta, fonte, corpo = 96) => (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.fillStyle = "#00000022"; c.fillRect(w - 26, 0, 26, h); c.save(); c.translate(w * .47, h * .06); c.rotate(Math.PI / 2); c.textBaseline = "middle"; c.font = fonte.replace("{}", corpo); c.fillStyle = tinta; c.fillText(texto, 0, 0, h * .86); c.restore(); };

// ---------- Jogos ----------
// luz: sol, céu e reflexos da maquete. fundo: paisagem pintada atrás. montar: o que fica no chão e no ar. caixa: capa do jogo.

const DIA = { sol: ["#fff2d8", 3.2, [-15, 24, 16]], ceu: ["#ffffff", "#9aa58a", .85], contra: ["#ffffff", 1.2, [14, 12, -18]] };
const radial = (c, w, h, x, y, r, dentro) => { const g = c.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, dentro); g.addColorStop(1, dentro.slice(0, 7) + "00"); c.fillStyle = g; c.fillRect(0, 0, w, h); };
const liso = (c, w, h, cor) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); };

const CARTOES = {
  "river-raid": {
    luz: { ...DIA, ceu: ["#e8fff2", "#7fa07a", .85], reflexo: { parede: "#cfeedd", mesa: "#3f8f5a", teto: "#fffdf4", lado: "#fff4d8", outro: "#c8f0ff", forca: .5 } },
    fundo(g, w, h) { // faixas de cor, como o céu dos jogos do Atari
      ["#0f6f72", "#17827c", "#239688", "#36aa92", "#52bd9b", "#74cfa5", "#99dfb0", "#bfecbd", "#e0f6cb", "#f6f7cf", "#fbe9a6"].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 17, w, 18); });
      F.serra(g, 190, [[30, 34, 60], [120, 24, 50], [215, 38, 70], [280, 26, 44]], "#2f8f57", "#4bb06a");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      const agua = textura(512, 512, (c) => { liso(c, 512, 512, "#2a6fe0"); for (let i = 0; i < 60; i++) { c.fillStyle = i % 3 ? "#5b9cf5" : "#b4dcff"; c.fillRect((i * 197) % 512, (i * 83) % 512, 40 + (i * 37) % 60, 7); } });
      O.terreno(k, objeto(0, -.7, 0, { traco: 0 }), { tampo: { map: agua, w: 13, h: 13, brilho: .25 }, frente: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#1d55bd"); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "#4d8df0" : "#7fb6ff"; c.fillRect((i * 71) % 256, 0, 8 + i % 3 * 6, 60 + (i * 53) % 196); } }), w: 8, h: 5 } });
      // Margens em degraus, como os blocos do jogo
      const margem = (pontos, semente) => { const s = new T.Shape(); pontos.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); const g = objeto(0, 0, 0, { traco: 1 }), verde = O.grama("#4bb155", "#74cf62", "#33944a", semente), solo = O.cor("#b98a45", .9); verde.wrapS = verde.wrapT = T.RepeatWrapping; verde.repeat.set(1 / 9, 1 / 9); k.laje(g, s, 4.5, solo, 0, -4.5, 0, null, 0); k.laje(g, s, .55, O.pintura(verde, .85), 0, -.5, 0, null, .05); };
      margem([[-20, -10], [-2.6, -10], [-2.6, -7.4], [-1, -7.4], [-1, -4], [-2.4, -4], [-2.4, .6], [-.4, .6], [-.4, 4.4], [1.4, 4.4], [1.4, 8.2], [-.4, 8.2], [-.4, 10.6], [-20, 10.6]], 1);
      margem([[2.4, -10], [20, -10], [20, 6.4], [11.4, 6.4], [11.4, 5], [5.2, 5], [5.2, 3.4], [2.6, 3.4], [2.6, -3], [3.8, -3], [3.8, -6.6], [2.4, -6.6]], 5);
      caixa(-7.7, -3.4, .4); con(7.4, -.8, -.42, 1.14); ctl(-5.4, 6.9, .3, 1.02, { plano: true });
      O.ponte(k, objeto(.6, -.5, -8.2), 6.4); const j = objeto(6.8, 16.2, -3, { giro: .62, esc: .98 }); j.rotation.order = "YXZ"; j.rotation.x = .62; j.rotation.z = -.12; O.jato(k, j);
      O.tanque(k, objeto(12, -.4, 8.4, { giro: -.3, esc: .9 })); O.navio(k, objeto(5.2, -.55, 8.4, { giro: .22, esc: .82 })); O.helicoptero(k, objeto(-.6, 17.6, -7, { giro: -.35, esc: .46 }));
      [[12.6, -7.4, 1.2], [9.6, -8.6, 1], [-12.9, 5.4, 1.05], [-11, 8.4, .8]].forEach(([x, z, e], i) => (i % 2 ? O.pinheiro : O.arvore)(k, objeto(x, 0, z, { esc: e })));
    },
    console: "atari", controle: "atari", fio: [[0, .5, -2.1], [3.7, .42, -4.4]],
    caixa: {
      cor: "#b3223c", lombada: lombada("#8f1830", "RIVER RAID", "#ffe9c8", "italic 900 {}px Gabarito"),
      pintar(c, w, h) {
        liso(c, w, h, "#c02a45"); radial(c, w, h, w / 2, 300, 620, "#e85a63cc");
        c.fillStyle = "#14113d"; c.fillRect(60, 520, w - 120, h - 580); c.save(); c.beginPath(); c.rect(76, 536, w - 152, h - 612); c.clip(); liso(c, w, h, "#49b157");
        c.fillStyle = "#2a6fe0"; [[330, 380], [250, 420], [300, 400], [380, 420], [300, 470], [240, 460]].forEach(([x, l], i) => c.fillRect(x, 536 + i * 134, l, 136)); c.fillStyle = "#6aa8fa"; for (let i = 0; i < 26; i++) c.fillRect(300 + (i * 131) % 330, 560 + (i * 97) % 760, 54, 12);
        [[120, 640], [190, 900], [110, 1150], [820, 620], [870, 900], [790, 1180], [880, 1090]].forEach(([x, y]) => { c.fillStyle = "#1f6f36"; c.beginPath(); c.arc(x, y, 50, 0, 7); c.fill(); c.fillStyle = "#6fd06a"; c.beginPath(); c.arc(x - 12, y - 14, 26, 0, 7); c.fill(); });
        const ponte = retrato(500, 200, 8, (k, g) => { g.rotation.x = .6; g.position.y = -1.4; O.ponte(k, g, 7); }), jato = retrato(700, 760, 11.4, (k, g) => { g.rotation.order = "YXZ"; g.rotation.set(.98, .28, 0); O.jato(k, g); });
        colar(c, ponte, 240, 560, 520); colar(c, jato, 190, 700, 620); c.restore();
        titulo(c, [["RIVER", .8], ["RAID", .74]], { x: 70, y: 56, larg: w - 140, fonte: "italic 900 {}px Gabarito", tintas: ["#fffaf0"], traco: .16, folga: .8, sombra: .06 });
      },
    },
  },

  "super-mario-bros": {
    luz: { ...DIA, reflexo: { parede: "#d5e8ff", mesa: "#c77a44", teto: "#ffffff", lado: "#fff4e0", outro: "#bcdcff", forca: .5 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3f86f2"], [.32, "#69a8fb"], [.62, "#b4dcff"]]);
      F.nuvem(g, 196, 26, .95); F.nuvem(g, 112, 40, .6); F.nuvem(g, 14, 58, .7); F.nuvem(g, 252, 78, .6);
      F.morro(g, 26, 196, 130, 92, "#4cbf52", "#8fe57c", "#2c9440"); F.morro(g, 176, 196, 120, 70, "#3aa94a", "#7ad968", "#238238"); F.morro(g, 274, 196, 120, 104, "#4cbf52", "#8fe57c", "#2c9440");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      const bloco = textura(256, 256, (c) => { liso(c, 256, 256, "#7a3214"); c.fillStyle = "#d8733a"; c.fillRect(8, 8, 240, 240); c.fillStyle = "#ffb887"; c.fillRect(8, 8, 240, 16); c.fillRect(8, 8, 16, 240); c.fillStyle = "#a84f22"; c.fillRect(8, 232, 240, 16); c.fillRect(232, 8, 16, 240); c.fillStyle = "#8f3f1a"; [[60, 90, 60, 10], [110, 90, 10, 60], [110, 150, 70, 10], [170, 150, 10, 44], [150, 50, 10, 42]].forEach((q) => c.fillRect(...q)); });
      O.terreno(k, objeto(0, 0, 0, { traco: 0 }), { tampo: { map: bloco, w: 3.4, h: 3.4, brilho: .8 }, frente: { map: bloco, w: 3.4, h: 3.4 } });
      caixa(-7.7, -3.4, .4); con(6, .2, -.42, 1.1); ctl(-3.2, 8.1, -.12, 1.14);
      O.cano(k, objeto(11, 0, -6.9), 9.2); [["tijolo", .1], ["blocoSurpresa", 2.8], ["tijolo", 5.5], ["blocoSurpresa", 8.2]].forEach(([n, x]) => O[n](k, objeto(x, 13, -6.4)));
      [[2.8, 17.4, .5], [8.2, 17.1, -.5], [-.7, 8.4, .2]].forEach(([x, y, giro]) => O.moeda(k, objeto(x, y, -6.2, { giro, esc: 1.05 })));
      O.cogumelo(k, objeto(11.4, 0, 8.1, { esc: 1.18 })); O.moita(k, objeto(-12.6, 0, 6.6, { esc: .85 })); const e = objeto(12.7, 14.6, -6, { giro: -.3 }); O.estrela(k, e, "#ffcf2e", 1.35);
    },
    console: "nes", controle: "nes", fio: [[-.6, .46, -1.7], [1.95, .84, 4.9]],
    caixa: {
      cor: "#1f3f9c", lombada: lombada("#19337f", "SUPER MARIO BROS.", "#ffb45a", "{}px Bungee", 78),
      pintar(c, w, h) {
        liso(c, w, h, "#2549ae"); radial(c, w, h, w / 2, 860, 640, "#5a94f0ee");
        const foto = retrato(1000, 760, 12, (k, g, objeto) => { [["tijolo", -4], ["blocoSurpresa", 0], ["tijolo", 4]].forEach(([n, x]) => O[n](k, objeto(x, -2.2, 0, { esc: 1.42, giro: .2 }))); O.moeda(k, objeto(0, 2.1, 0, { esc: 1.15, giro: .4 })); O.cogumelo(k, objeto(4.1, 1.7, 0, { esc: .82 })); });
        c.fillStyle = "#14113d"; c.fillRect(0, 1210, w, 10); for (let i = 0; i < 7; i++) { const x = i * 148 - 10; liso2(c, x, 1220, 144, 170, "#7a3214"); liso2(c, x + 6, 1226, 132, 160, "#d8733a"); liso2(c, x + 6, 1226, 132, 16, "#ffb887"); }
        colar(c, foto, 40, 520, 920); titulo(c, [["SUPER", .72], ["MARIO", .86], ["BROS.", .74]], { x: 60, y: 44, larg: w - 120, fonte: "{}px Bungee", tintas: ["#ff9a3d"], traco: .18, folga: .8, sombra: .06 });
      },
    },
  },

  "super-mario-world": {
    luz: { ...DIA, ceu: ["#fff4da", "#8f9a5a", .85], contra: ["#ffe2a0", 1.4, [14, 12, -18]], reflexo: { parede: "#ffe9b8", mesa: "#7fae58", teto: "#fffdf4", lado: "#fff4d8", outro: "#ffe6b0", forca: .5 } },
    ceu: [[0, "#ffc13e"], [.3, "#ffda78"], [.55, "#fff0be"], [.75, "#fff8dd"]],
    fundo(g) {
      F.nuvem(g, 212, 38, 1, "#fffdf4", "#ffe3a4"); F.nuvem(g, 116, 22, .7, "#fffdf4", "#ffe3a4"); F.nuvem(g, 16, 60, .7, "#fffdf4", "#ffe3a4");
      F.morro(g, 30, 200, 120, 110, "#9fd66a", "#cdf08e", "#74b850"); F.morro(g, 232, 200, 150, 96, "#9fd66a", "#cdf08e", "#74b850");
      F.morro(g, 146, 205, 130, 88, "#67bd4d", "#a5e06c", "#3f9a3d"); F.morro(g, 290, 205, 90, 62, "#67bd4d", "#a5e06c", "#3f9a3d");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      campina(k, objeto); caixa(-7.7, -3.4, .4); con(6.2, .4, -.42, 1.24); ctl(-3.1, 8.2, -.1, 1.1);
      O.portal(k, objeto(10.8, 0, -7.2, { giro: -.2 }), 9.6); const o = objeto(11.4, .5, 8.2, { giro: .4 }); O.ovo(k, o); o.rotation.z = -.12; ninho(k, objeto(11.4, 0, 8.2));
      [["#ffcf2e", 0], ["#35b84a", 2.8], ["#e5352b", 5.6], ["#2f6fe4", 8.4]].forEach(([c, x], i) => O.blocoExclama(k, objeto(x, 13.4 + (i % 2) * .5, -6.6, { giro: -.12 }), c));
      const ch = objeto(-.4, 6.6, -6, { giro: .2, esc: .96 }); ch.rotation.z = -.3; O.chave(k, ch); const p = objeto(12.9, 15.6, -6, { giro: -.2, esc: 1.05 }); p.rotation.z = -.5; O.pena(k, p);
      [[-13.2, 6.4, "#ff5fa2"], [-11.2, 8.8, "#fff6dc"], [7.2, 9.8, "#ff5fa2"]].forEach(([x, z, c]) => O.flor(k, objeto(x, 0, z), c));
    },
    console: "snes", controle: "snes", fio: [[0, .5, -2], [-1.75, .64, 5]],
    caixa: {
      cor: "#f3b71c", lombada: lombada("#e39d10", "SUPER MARIO WORLD", "#5a2208", "{}px 'Luckiest Guy'"),
      pintar(c, w, h) {
        liso(c, w, h, "#f8bf22"); radial(c, w, h, w / 2, h * .66, 640, "#ffe89aff");
        const foto = retrato(900, 900, 11, (k, g, objeto) => { O.ovo(k, objeto(0, -3.6, 0, { giro: .5, esc: 1.42 })); ninho(k, objeto(0, -4.1, 0, { esc: 1.42 })); const p = objeto(-3.7, .9, 1, { giro: .3, esc: 1.15 }); p.rotation.z = .4; O.pena(k, p); const q = objeto(3.6, -1.6, -1, { giro: -.3, esc: 1.02 }); q.rotation.z = -.3; O.chave(k, q); });
        colar(c, foto, 40, 500, 920); titulo(c, [["SUPER", .66], ["MARIO", .92], ["WORLD", .92]], { x: 60, y: 46, larg: w - 120, fonte: "{}px 'Luckiest Guy'", tintas: ["#3f9be8", "#ffd63a", "#46b553", "#f4524a", "#ff9a3d"], torto: 1, traco: .24, folga: .82, sombra: .05 });
      },
    },
  },

  "sonic": {
    luz: { ...DIA, ceu: ["#f0f2ff", "#8a90a8", .85], reflexo: { parede: "#c9d2ff", mesa: "#5fae58", teto: "#ffffff", lado: "#fff4e0", outro: "#b8c8ff", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3a4fd6"], [.25, "#6a82f0"], [.5, "#a9bcff"], [.56, "#dfe6ff"]]);
      F.nuvem(g, 150, 22, .9, "#ffffff", "#c3cdfb"); F.nuvem(g, 246, 44, .8, "#ffffff", "#c3cdfb"); F.nuvem(g, 14, 58, .7, "#ffffff", "#c3cdfb");
      F.serra(g, 168, [[20, 40, 60], [96, 26, 44], [176, 46, 66], [262, 34, 56]], "#6d7fd8", "#8fa0ee");
      const m = g.createLinearGradient(0, 164, 0, 200); m.addColorStop(0, "#3f8df0"); m.addColorStop(1, "#1f5fd6"); g.fillStyle = m; g.fillRect(0, 164, w, 44);
      for (let i = 0; i < 46; i++) { g.fillStyle = i % 3 ? "#9fd0ff" : "#ffffff"; g.fillRect((i * 67) % w, 166 + (i * 29) % 34, 5 + i % 4 * 3, 1); }
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      const barro = O.xadrez("#e39a4c", "#97501d"), relva = O.xadrez("#38923c", "#49a744"); O.terreno(k, objeto(0, 0, 0, { traco: 0 }), { tampo: { map: relva, w: 5.2, h: 5.2 }, frente: { map: barro, w: 3.9, h: 3.9 } });
      const g = objeto(0, 0, 0, { traco: 1 }), v = O.cor("#4cb848", .7); k.caixa(g, 40, .7, .5, v, 0, -.62, 10.95, null, .16); k.repetir(g, new T.ConeGeometry(.66, 1.5, 4), v, Array.from({ length: 31 }, (_, i) => [(i - 15) * 1.3, -1.2, 11.02, Math.PI / 4, 0, Math.PI]));
      caixa(-7.7, -3.4, .4); con(6.4, .3, -.42, 1.12); ctl(-3, 8.2, -.1, 1.06);
      O.looping(k, objeto(7.6, -.2, -7.2, { giro: -.2 }), 5.1); O.palmeira(k, objeto(-.6, 0, -8.4), 10.5); O.palmeira(k, objeto(14.2, 0, -5.4), 7.4);
      [[-.4, 6], [1.9, 7.6]].forEach(([x, y]) => O.argola(k, objeto(x, y, -4.6, { giro: .4, esc: .9 }))); [[3.2, 16.9, .5], [6.2, 18, .1], [9.2, 17.2, -.4]].forEach(([x, y, giro]) => O.argola(k, objeto(x, y, -6, { giro, esc: .95 })));
      O.trampolim(k, objeto(11.4, 0, 8, { giro: -.35, esc: .98 })); O.girassol(k, objeto(-12.6, 0, 6.8, { esc: .92 })); [["#28d07a", 12.4, 14.2], ["#e8443c", -13, 15.4]].forEach(([c, x, y]) => O.gema(k, objeto(x, y, -5, { esc: 1.05 }), c));
    },
    console: "mega", controle: "mega", fio: [[0, .5, -1.8], [-3.35, .66, 4.6]],
    caixa: {
      cor: "#1f55c9", lombada: lombada("#1a469f", "SONIC THE HEDGEHOG", "#ffd83d", "italic {}px 'Bowlby One'", 74),
      pintar(c, w, h) {
        liso(c, w, h, "#1f5bd6"); radial(c, w, h, w / 2, 800, 700, "#7fc4ffff"); c.fillStyle = "#3f8df0"; c.fillRect(0, 960, w, 200); for (let i = 0; i < 24; i++) { c.fillStyle = "#bfe0ff"; c.fillRect((i * 173) % w, 980 + (i * 61) % 120, 90, 9); }
        for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? "#e39a4c" : "#97501d"; c.fillRect(i * 126, 1160 + j * 116, 126, 116); } c.fillStyle = "#4cb848"; c.fillRect(0, 1110, w, 60); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 86, 1168); c.lineTo(i * 86 + 86, 1168); c.lineTo(i * 86 + 43, 1216); c.fill(); } c.fillStyle = "#8fe57c"; c.fillRect(0, 1110, w, 14);
        const foto = retrato(1000, 900, 15, (k, g, objeto) => { O.looping(k, objeto(0, -5.8, -2, { giro: .12 }), 5); O.palmeira(k, objeto(-6, -5.8, 0), 8.6); O.palmeira(k, objeto(6.2, -5.8, 0), 7); O.argola(k, objeto(0, -1.2, 1, { giro: .35, esc: 1.5 })); O.gema(k, objeto(3.7, -5.6, 3, { esc: 1.1 }), "#28d07a"); O.gema(k, objeto(-3.4, -5.6, 3, { esc: 1.1 }), "#e8443c"); }, { olho: [0, 5, 30] });
        colar(c, foto, 20, 330, 960); titulo(c, [["SONIC", .9]], { x: 50, y: 60, larg: w - 100, fonte: "italic {}px 'Bowlby One'", tintas: ["#ffd83d"], traco: .2, sombra: .06 }); titulo(c, [["THE HEDGEHOG", .82]], { x: 50, y: 316, larg: w - 100, fonte: "italic {}px 'Bowlby One'", tintas: ["#fffaf0"], contorno: "#c2261f", traco: .3 });
      },
    },
  },

  "top-gear": {
    luz: { sol: ["#ffd9a0", 3.1, [-14, 18, 15]], ceu: ["#ffd9c4", "#6a5a8a", .9], contra: ["#ff9a5c", 2, [12, 9, -18]], reflexo: { parede: "#ffc59a", mesa: "#6a607a", teto: "#fff0dc", lado: "#ffd0a0", outro: "#ff9a6a", forca: .6 } },
    ceu: [[0, "#4a2a8a"], [.16, "#8a3a9c"], [.32, "#e0567a"], [.46, "#ff9a56"], [.58, "#ffd583"]],
    fundo(g) {
      F.sol(g, 196, 120, 40, "#fff0ae", "#ffd070"); g.fillStyle = "#ffb45c"; [[132, 2], [141, 3], [150, 4]].forEach(([y, a]) => g.fillRect(150, y, 92, a));
      F.serra(g, 186, [[18, 52, 70], [110, 34, 56], [176, 26, 40], [258, 48, 66]], "#5a2f78", "#8a4a94"); F.predios(g, 184, Array.from({ length: 16 }, (_, i) => [i * 19 - 4, 15, 12 + ((i * 7) % 5) * 5]), "#3a2058", ["#ffd070", "#ff9a5c"], 3);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      pista(k, objeto); caixa(-7.7, -3.4, .4); con(6.6, -.8, -.42, 1.12); ctl(-6.2, 8.2, .06, 1);
      O.esportivo(k, objeto(4.2, 0, 8, { giro: 1.08, esc: 1.02 }), "#e02d2a", "#fff6dc"); O.taca(k, objeto(12, 0, -7.6, { giro: -.2, esc: 1.3 }));
      O.bandeirada(k, objeto(-.2, 0, -8.2), 14); O.semaforo(k, objeto(13.2, 0, 6.4, { esc: .8 }), 7);
    },
    console: "snes", controle: "snes", etiqueta: { cena: "corrida", titulo: "TOP GEAR", fundo: "#1d1838", cor: "#ffd83d" }, fio: [[0, .5, -2], [-1.75, .64, 5]],
    caixa: {
      cor: "#241d48", lombada: lombada("#1a1536", "TOP GEAR", "#ffd83d", "italic {}px 'Racing Sans One'", 130),
      pintar(c, w, h) {
        const d = c.createLinearGradient(0, 0, 0, 900); [[0, "#2a1d5a"], [.4, "#a03a8c"], [.7, "#f2607a"], [.95, "#ffb45c"]].forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, 0, w, h); c.fillStyle = "#fff0ae"; c.beginPath(); c.arc(w / 2, 760, 210, 0, 7); c.fill();
        c.fillStyle = "#4a2768"; [[0, 200], [260, 150], [560, 120], [860, 210]].forEach(([x, a]) => { c.beginPath(); c.moveTo(x - 300, 900); c.lineTo(x, 900 - a); c.lineTo(x + 300, 900); c.fill(); }); c.fillStyle = "#2f7a52"; c.fillRect(0, 890, w, 500);
        [["#fff6e4", 90, 760], ["#454558", 70, 640]].forEach(([q, a, b]) => { c.fillStyle = q; c.beginPath(); c.moveTo(w / 2 - a, 890); c.lineTo(w / 2 + a, 890); c.lineTo(w / 2 + b, h); c.lineTo(w / 2 - b, h); c.fill(); }); c.fillStyle = "#ffe28a"; [[930, 8, 40], [1000, 14, 60], [1100, 22, 90]].forEach(([y, l, a]) => c.fillRect(w / 2 - l / 2, y, l, a));
        const foto = retrato(1000, 620, 9.6, (k, g) => { g.position.y = -1.3; g.rotation.y = .5; O.esportivo(k, g, "#e8302c", "#fff6dc"); }, { olho: [0, 9, 30] }); colar(c, foto, 40, 740, 940);
        titulo(c, [["TOP", .66], ["GEAR", .86]], { x: 50, y: 60, larg: w - 100, fonte: "italic {}px 'Racing Sans One'", tintas: ["#ffd83d"], traco: .14, folga: .76, sombra: .07 });
      },
    },
  },

  "final-fantasy-vii": {
    luz: { sol: ["#e4f0ff", 2.7, [-13, 24, 15]], ceu: ["#b4c8d8", "#2a4048", 1], contra: ["#4dffb4", 2.2, [12, 9, -16]], pontos: [["#3dffab", 90, -13.5, 2, 8, 13], ["#3dffab", 90, 12, 4, -5, 12]], reflexo: { parede: "#7f9aa2", mesa: "#3a4f56", teto: "#f4faff", lado: "#e0ecff", outro: "#8fdcc0", forca: .6 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#06262e"], [.25, "#0f4a50"], [.46, "#1f8a7a"], [.6, "#6fe0b0"]]); for (let i = 0; i < 46; i++) { g.fillStyle = i % 4 ? "#7fd0c4" : "#eafff6"; g.fillRect((i * 83) % w, (i * 37) % 100, 1, 1); }
      // Meteoro
      const m = g.createRadialGradient(236, 40, 6, 236, 40, 46); m.addColorStop(0, "#ff7a3ccc"); m.addColorStop(1, "#ff3a1c00"); g.fillStyle = m; g.fillRect(180, 0, 108, 100); g.fillStyle = "#8a2418"; g.beginPath(); g.arc(236, 40, 21, 0, 7); g.fill(); g.fillStyle = "#d8482a"; g.beginPath(); g.arc(232, 36, 18, 0, 7); g.fill(); g.fillStyle = "#ff9a56"; g.beginPath(); g.arc(227, 31, 9, 0, 7); g.fill(); g.fillStyle = "#6d1a14"; [[240, 44, 4], [228, 46, 3], [246, 32, 3]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
      F.predios(g, 192, Array.from({ length: 13 }, (_, i) => [i * 24 - 8, 20, 44 + ((i * 11) % 7) * 8]), "#14565c", ["#6fe0b0", "#ffd27a"], 2); F.predios(g, 192, Array.from({ length: 12 }, (_, i) => [i * 26 - 14, 22, 24 + ((i * 5) % 6) * 7]), "#0b3239", ["#ffd27a", "#9fffd8"], 7);
      g.fillStyle = "#0b3239"; [[52, 78], [150, 70], [204, 84]].forEach(([x, y]) => { g.fillRect(x, y, 2, 40); g.fillStyle = "#ff5a48"; g.fillRect(x, y - 2, 2, 2); g.fillStyle = "#0b3239"; });
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      const chapa = textura(256, 256, (c) => { liso(c, 256, 256, "#2b474e"); c.fillStyle = "#4b6d74"; c.fillRect(5, 5, 246, 246); c.fillStyle = "#6a8f94"; c.fillRect(5, 5, 246, 7); c.fillStyle = "#38575e"; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { c.save(); c.translate(38 + i * 45, 40 + j * 45); c.rotate((i + j) % 2 ? .78 : -.78); c.fillRect(-13, -3, 26, 6); c.restore(); } c.fillStyle = "#a8c4c4"; [[18, 20], [238, 20], [18, 238], [238, 238]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }); });
      const lado = textura(512, 256, (c) => { liso(c, 512, 256, "#1d343b"); c.fillStyle = "#38575e"; c.fillRect(0, 0, 512, 44); c.fillStyle = "#5dffb8"; c.fillRect(0, 60, 512, 16); c.fillStyle = "#c9fff0"; c.fillRect(0, 64, 512, 5); for (let i = 0; i < 8; i++) { c.fillStyle = "#10242a"; c.fillRect(i * 64, 92, 40, 164); c.fillStyle = "#4b6d74"; c.fillRect(i * 64 + 44, 92, 14, 164); } });
      O.terreno(k, objeto(0, 0, 0, { traco: 0 }), { tampo: { map: chapa, w: 5, h: 5, brilho: .45 }, frente: { map: lado, w: 10, h: 5.4 } });
      caixa(-7.7, -3.4, .4); con(6.6, .5, -.42, 1.14); ctl(-3, 8.3, -.1, 1.1);
      O.reator(k, objeto(12.2, 0, -8, { esc: 1.02 }), 14); const e = objeto(1.1, -.3, -6.2, { giro: .22, esc: 1.12 }); e.rotation.order = "YXZ"; e.rotation.z = -.13; O.espadao(k, e);
      [["#35e08a", 6.2, 13, 1.05], ["#ffd23f", 9.2, 9.6, .8], ["#e8443c", 5.2, 8.7, .72], ["#4f8bff", -13, 1.2, .95], ["#b45cf0", 12.6, .1, 1.05]].forEach(([c, x, y, t], i) => O.orbe(k, objeto(x, y, i < 3 ? -4 : i === 3 ? 6.6 : 8.4), c, t)); O.barril(k, objeto(-12.6, 0, -7.4), "#c2552c");
    },
    console: "ps1", controle: "ps", fio: [[0, .5, -1.8], [-2.15, .45, 4.4]],
    caixa: {
      cor: "#10262d", lombada: lombada("#0b1c22", "FINAL FANTASY VII", "#eafff6", "700 {}px Cinzel", 92),
      pintar(c, w, h) {
        const d = c.createLinearGradient(0, 0, 0, h); [[0, "#081a20"], [.5, "#0f3f45"], [1, "#1f7a6a"]].forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, 0, w, h); radial(c, w, h, w * .5, 940, 640, "#4dffb4aa");
        for (let i = 0; i < 9; i++) { const x = i * 122 - 40, a = 240 + ((i * 7) % 5) * 60; c.fillStyle = "#0a262c"; c.fillRect(x, h - a, 108, a); c.fillStyle = i % 2 ? "#ffd27a" : "#7dffcb"; for (let j = 0; j < 12; j++) if ((i * 5 + j * 7) % 3) c.fillRect(x + 16 + (j % 3) * 30, h - a + 26 + Math.floor(j / 3) * 46, 14, 20); }
        const foto = retrato(620, 1000, 9.6, (k, g, objeto) => { const e = objeto(0, -6.9, 0, { giro: .3, esc: .96 }); e.rotation.order = "YXZ"; O.espadao(k, e); }, { olho: [0, 2, 30] }); colar(c, foto, 170, 380, 640, 1032, { giro: .3, traco: 10 });
        const mt = retrato(400, 400, 4, (k, g, objeto) => { O.orbe(k, objeto(-1, -1.7, 0), "#35e08a", .8); O.orbe(k, objeto(.9, -.4, 0), "#e8443c", .62); }); colar(c, mt, 90, 900, 360);
        titulo(c, [["FINAL", .62], ["FANTASY VII", .92]], { x: 40, y: 80, larg: w - 80, fonte: "700 {}px Cinzel", tintas: ["#f4fffb"], contorno: "#06161a", traco: .12, folga: 1 });
      },
    },
  },

  "zelda": {
    luz: { sol: ["#ffe2ac", 3.3, [-15, 22, 14]], ceu: ["#fff0cc", "#8a8a5a", .85], contra: ["#ffc46a", 1.7, [13, 10, -18]], reflexo: { parede: "#ffe2a8", mesa: "#7f9a58", teto: "#fffaf0", lado: "#fff0cc", outro: "#ffd890", forca: .52 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#f2a83a"], [.25, "#ffcc5c"], [.46, "#ffe79a"], [.6, "#fff6cf"]]); F.sol(g, 128, 118, 22, "#fffbe4", "#fff0b0"); F.nuvem(g, 34, 48, .75, "#fff6dc", "#ffdf9a"); F.nuvem(g, 150, 34, .62, "#fff6dc", "#ffdf9a");
      // Montanha com o anel de fumaça no topo
      const fumaca = (de, ate) => { for (const [c, d, r] of [["#e3b880", 2, 6], ["#fff6e0", 0, 5.4]]) { g.fillStyle = c; for (let i = 0; i <= 12; i++) { const a = de + (ate - de) * i / 12; g.beginPath(); g.arc(222 + Math.cos(a) * 27, 88 + Math.sin(a) * 7 + d, r - (i % 2) * 1.4, 0, 7); g.fill(); } } };
      fumaca(Math.PI, 2 * Math.PI); F.serra(g, 190, [[222, 124, 88]], "#a8643c", "#c98450"); g.fillStyle = "#ff8a3c"; g.beginPath(); g.moveTo(217, 74); g.lineTo(222, 66); g.lineTo(227, 74); g.lineTo(224, 73); g.lineTo(222, 78); g.lineTo(219, 73); g.fill(); fumaca(0, Math.PI);
      F.serra(g, 190, [[150, 40, 60], [286, 52, 50]], "#8a9a52", "#a9b868");
      // Castelo
      const p = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); }; [[134, 132, 12], [172, 132, 12], [150, 116, 18]].forEach(([x, y, l]) => { p(x, y, l, 60, "#e9d9b4"); p(x + l * .62, y, l * .38, 60, "#c9b48c"); g.fillStyle = "#3f63b8"; g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + l / 2, y - 17); g.lineTo(x + l + 2, y); g.fill(); p(x + l / 2 - 1.5, y + 8, 3, 6, "#6d5434"); }); p(142, 152, 36, 40, "#dcc99f"); p(155, 168, 9, 24, "#6d4a28");
      F.morro(g, 60, 200, 130, 50, "#8fbf56", "#bfe07a", "#6f9f42"); F.morro(g, 206, 200, 170, 34, "#7fb24c", "#b4d86c", "#5f923a");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      campina(k, objeto, "#6a7a44"); const pedra = O.cor("#b9b29c", .9), piso = objeto(0, 0, 0, { traco: 1 }); [[1.2, 4.6, 1.5], [3.6, 9.6, 1.3], [-.6, 1.6, 1.2], [12.8, 4.2, 1.2], [8.4, 9.5, 1.1]].forEach(([x, z, t], i) => k.laje(piso, redondo(t * 1.6, t * 1.2, .4), .16, pedra, x, 0, z, null, .05).rotation.y = i);
      caixa(-7.7, -3.4, .4); con(6.6, .2, -.42, 1.16); ctl(-3.2, 7.7, -.08, 1.06);
      O.espadaNaPedra(k, objeto(11.6, 0, -7.2, { giro: -.3, esc: 1.22 })); const s = objeto(.8, 0, -5.4, { giro: .22, esc: 1.2 }); s.rotation.order = "YXZ"; s.rotation.x = -.14; O.escudo(k, s);
      O.ocarina(k, objeto(11.4, 0, 8.4, { giro: -.3, esc: 1.02 })); O.bau(k, objeto(-12.2, 0, 5.4, { giro: .5, esc: .92 })); [2.6, 5.8, 9].forEach((x, i) => O.coracao(k, objeto(x, 18.4, -6, { giro: .1 }), "#f0342c", i === 2 ? .82 : 1)); O.fada(k, objeto(-.2, 12.6, -4.6, { esc: 1.05 })); O.pedraVerde(k, objeto(5.4, 0, 9.3, { giro: .35, esc: .72 }));
    },
    console: "n64", controle: "n64", fio: [[0, .5, -2.2], [-3.75, .8, 3.9]],
    caixa: {
      cor: "#c99a2e", lombada: lombada("#b08422", "THE LEGEND OF ZELDA", "#6d1414", "900 {}px Cinzel", 84),
      pintar(c, w, h) {
        const d = c.createLinearGradient(0, 0, w, h); [[0, "#e8bf50"], [.35, "#d3a02c"], [.6, "#f0cd66"], [1, "#b8841e"]].forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, 0, w, h); radial(c, w, h, w / 2, 930, 560, "#fff0b0cc"); c.strokeStyle = "#8a5f14"; c.lineWidth = 12; c.strokeRect(30, 30, w - 60, h - 60);
        const esp = retrato(420, 1240, 4.4, (k, g, objeto) => { O.espadaNaPedra(k, objeto(0, -4.9, 0, { giro: .15 }), false); }, { olho: [0, 1, 30] }), esc = retrato(700, 860, 6.4, (k, g, objeto) => O.escudo(k, objeto(0, -3, 0, { giro: .25, esc: 1.14 })), { olho: [0, 1, 30] });
        colar(c, esp, 330, 395, 330, 974, { giro: .62 }); colar(c, esc, 170, 590, 610);
        titulo(c, [["THE LEGEND OF", .62]], { x: 60, y: 78, larg: w - 120, fonte: "900 {}px Cinzel", tintas: ["#5a1010"], contorno: "#fff1c2", traco: .22 }); titulo(c, [["ZELDA", .94]], { x: 60, y: 150, larg: w - 120, fonte: "900 {}px Cinzel", tintas: ["#b3171a"], contorno: "#fff1c2", traco: .16 }); titulo(c, [["OCARINA OF TIME", .7]], { x: 60, y: 408, larg: w - 120, fonte: "900 {}px Cinzel", tintas: ["#5a1010"], contorno: "#fff1c2", traco: .22 });
      },
    },
  },

  "gta-san-andreas": {
    luz: { sol: ["#ffd2a0", 3.1, [-15, 17, 15]], ceu: ["#ffd4e4", "#6a4a7a", .95], contra: ["#ff7ab0", 2, [13, 9, -17]], reflexo: { parede: "#ffb8c8", mesa: "#7a607a", teto: "#ffe9dc", lado: "#ffd0a0", outro: "#ff8ab8", forca: .6 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#6a2f96"], [.16, "#c04a9c"], [.32, "#f77fa8"], [.46, "#ffb08a"], [.6, "#ffe0a0"]]); F.sol(g, 176, 122, 36, "#fff3b8", "#ffd890"); g.fillStyle = "#ffa07a"; [[134, 2], [142, 3], [150, 4]].forEach(([y, a]) => g.fillRect(136, y, 82, a));
      F.predios(g, 190, [[-4, 18, 62], [14, 14, 84], [28, 20, 54], [92, 16, 70], [108, 20, 96], [128, 14, 60], [142, 18, 44], [206, 16, 58], [222, 22, 88], [244, 16, 68], [260, 30, 50]], "#8a3f7c", ["#ffd890", "#ffb08a"], 4); F.predios(g, 192, Array.from({ length: 15 }, (_, i) => [i * 21 - 6, 18, 16 + ((i * 7) % 5) * 7]), "#4f2458", ["#ffd070", "#ff9ac0"], 9);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      calcada(k, objeto); caixa(-7.7, -3.4, .4); con(4.6, -2.6, 1.1, .96); ctl(-5.6, 8.3, .04, 1.02, { cor: "#26262c", escuro: "#3a3a42", alavancas: true });
      O.conversivel(k, objeto(6.2, -.3, 7.3, { giro: 1.12, esc: 1.06 }), "#12b3a4"); O.palmeira(k, objeto(13, 0, -7.4), 14.5, ["#8a5a3c", "#6d4028"], ["#2f8f5a", "#5fc46a"]); O.palmeira(k, objeto(-1.6, 0, -8.8), 12.4, ["#8a5a3c", "#6d4028"], ["#2f8f5a", "#5fc46a"]);
      O.helicoptero(k, objeto(7, 18, -6, { giro: -.35, esc: .74 }), "#2b2e4a", "#ff5fa2"); O.radio(k, objeto(11.4, 0, -.6, { giro: -.42, esc: .92 })); O.dinheiro(k, objeto(11.7, 3.4, -.8, { giro: -.5, esc: .8 }), 2); O.spray(k, objeto(-12.8, 0, 5.6, { esc: .9 }), "#ff4fa0"); O.dinheiro(k, objeto(-11.2, 0, 8.6, { giro: .4, esc: .78 }), 3);
    },
    console: "ps2", controle: "ps",
    caixa: {
      cor: "#17151f", lombada: lombada("#121019", "GTA SAN ANDREAS", "#ffffff", "{}px 'Permanent Marker'", 104),
      pintar(c, w, h) {
        liso(c, w, h, "#121019"); const quadro = (x, y, a, b, fundo, foto, fx, fy, fl) => { c.save(); c.beginPath(); c.rect(x, y, a, b); c.clip(); const d = c.createLinearGradient(0, y, 0, y + b); fundo.forEach((q, i) => d.addColorStop(i / (fundo.length - 1), q)); c.fillStyle = d; c.fillRect(x, y, a, b); if (foto) colar(c, foto, x + fx, y + fy, fl, undefined, { traco: 8 }); c.restore(); };
        const heli = retrato(700, 420, 10, (k, g) => { g.position.y = -1.6; g.rotation.y = -.35; O.helicoptero(k, g, "#2b2e4a", "#ff5fa2"); }), carro = retrato(900, 520, 11.4, (k, g) => { g.position.y = -1; g.rotation.y = .75; O.conversivel(k, g, "#12b3a4"); }), palma = retrato(500, 700, 9.6, (k, g) => { g.position.y = -6.4; O.palmeira(k, g, 10, ["#8a5a3c", "#6d4028"], ["#2f8f5a", "#5fc46a"]); }), grana = retrato(500, 420, 4.6, (k, g) => { g.position.y = -1.1; g.rotation.y = -.4; O.dinheiro(k, g, 3); }), som = retrato(700, 560, 8.6, (k, g) => { g.position.y = -2.2; g.rotation.y = -.3; O.radio(k, g); });
        quadro(34, 34, 560, 380, ["#3f8df0", "#a9d8ff"], heli, 10, 20, 540); quadro(614, 34, 352, 560, ["#8a3a9c", "#ff8a6a", "#ffd583"], palma, -40, 40, 430); quadro(34, 434, 560, 160, ["#ffd23f", "#ff9a3d"]); quadro(34, 880, 400, 466, ["#1f8a5a", "#8fe07a"], grana, 0, 70, 400); quadro(454, 880, 512, 220, ["#f2607a", "#ffb48a"]); quadro(454, 880, 512, 466, ["#e0457a", "#ffb48a"], som, 6, 30, 500);
        colar(c, carro, 130, 1010, 780); c.fillStyle = "#121019"; c.fillRect(0, 580, w, 330);
        titulo(c, [["GTA", .56]], { x: 60, y: 560, larg: w - 120, fonte: "{}px 'Permanent Marker'", tintas: ["#ffffff"], contorno: "#121019", traco: .2 }); titulo(c, [["SAN ANDREAS", .96]], { x: 40, y: 772, larg: w - 80, fonte: "{}px 'Permanent Marker'", tintas: ["#ffd23f"], contorno: "#121019", traco: .2 });
      },
    },
  },
};
export const NOMES = [...Object.keys(CARTOES), "super-nintendo"];

const liso2 = (c, x, y, w, h, cor) => { c.fillStyle = cor; c.fillRect(x, y, w, h); };
const campina = (k, objeto, solo, x0 = -20, x1 = 20) => O.terreno(k, objeto((x0 + x1) / 2, 0, 0, { traco: 0 }), { larg: x1 - x0, tampo: { map: O.grama("#4fa045", "#76c457", "#3c8a3a"), w: 9, h: 9 }, frente: { map: solo ? O.terra("#8f7a55", "#b8a37a", "#5f4e34") : O.terra("#b8702f", "#d9954a", "#8a4c1c"), w: 11, h: 5.4 }, franja: "#4ba341" });
/** Asfalto com faixa, linha de largada quadriculada e zebra na borda da frente. */
const pista = (k, objeto, x0 = -20, x1 = 20) => {
  const g = objeto(0, 0, 0, { traco: 0 }), larg = x1 - x0, m = (x0 + x1) / 2, asfalto = textura(512, 512, (c) => { liso(c, 512, 512, "#4b4a5e"); for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? "#57566c" : "#403f52"; c.fillRect((i * 149) % 512, (i * 211) % 512, 7, 5); } });
  O.terreno(k, g, { larg: larg, tampo: { map: asfalto, w: 10, h: 10, brilho: .7 }, frente: { map: O.terra("#6a4a5e", "#8a6478", "#4a3044"), w: 11, h: 5.4 } }); g.position.x = m;
  const e = objeto(m, 0, 0, { traco: 0 }), claro = O.cor("#fff6e4", .6), vermelho = O.cor("#e0392e", .5); for (let i = 0; i < larg / 2; i++) k.caixa(e, 2, .4, 1.1, i % 2 ? claro : vermelho, -larg / 2 + 1 + i * 2, -.12, 10.6, null, .08);
  for (let i = 0; i < larg / 4.4; i++) k.caixa(e, 2.5, .03, .4, O.cor("#ffe28a", .6), -larg / 2 + 2 + i * 4.4, 0, 4.9, null, .005); return g;
};
/** Rua com guia e calçada, para a cidade grande. */
const calcada = (k, objeto) => {
  const rua = textura(512, 512, (c) => { liso(c, 512, 512, "#57506a"); for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? "#645c78" : "#4a4460"; c.fillRect((i * 149) % 512, (i * 211) % 512, 7, 5); } }), placa = textura(256, 256, (c) => { liso(c, 256, 256, "#a8929c"); c.fillStyle = "#cbb4b8"; c.fillRect(4, 4, 248, 248); c.fillStyle = "#dcc8c8"; c.fillRect(4, 4, 248, 8); });
  O.terreno(k, objeto(0, -.3, 0, { traco: 0 }), { tampo: { map: rua, w: 10, h: 10, brilho: .65 }, frente: { map: O.terra("#5a4258", "#7a5c72", "#3f2c40"), w: 11, h: 5.4 } }); placa.wrapS = placa.wrapT = T.RepeatWrapping; placa.repeat.set(10, 3.4); const g = objeto(0, 0, 0, { traco: 1 }), t = k.por(g, new T.PlaneGeometry(40, 13.6), O.pintura(placa, .85), 0, .01, -3.2); t.rotation.x = -Math.PI / 2; k.caixa(g, 40, .5, .7, O.cor("#e6d6d2", .7), 0, -.48, 3.7, null, .1); for (let i = 0; i < 9; i++) k.caixa(g, 2.6, .03, .36, O.cor("#ffd83d", .6), -18 + i * 4.6, -.29, 9.9, null, .005);
};
function ninho(k, g) {
  const m = O.cor("#c98b3f", .8), e = O.cor("#8f5a22", .8);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 1.75; k.tubo(g, .2, 1.9, i % 3 ? m : e, Math.cos(a) * r, .28 + (i % 2) * .22, Math.sin(a) * r).rotation.set(0, -a, Math.PI / 2 + (i % 2 ? .35 : -.3), "YXZ"); }
  k.tubo(g, 1.9, .4, e, 0, 0, 0, null, 1.7, .1);
}

/** Super Nintendo com os dois jogos: o dia do Super Mario World vira o fim de tarde do Top Gear. */
const DUPLA = {
  ...CARTOES["super-mario-world"], etiqueta: undefined, largura: 604,
  luz: { ...CARTOES["super-mario-world"].luz, contra: ["#ffb87a", 1.7, [16, 12, -18]] },
  fundo(g, w, h) {
    // De um lado para o outro, o céu muda aos poucos, passando pelo laranja.
    const coluna = (cores) => tela(1, h, (c) => F.ceu(c, 1, h, cores)).getContext("2d").getImageData(0, 0, 1, h).data, img = g.createImageData(w, h);
    const [dia, meio, tarde] = [CARTOES["super-mario-world"].ceu, [[0, "#d9668f"], [.2, "#ff8a6a"], [.42, "#ffb866"], [.6, "#ffe3a0"]], CARTOES["top-gear"].ceu].map(coluna);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = Math.min(2, Math.max(0, (x - 150) / 135)), [a, b, v] = t < 1 ? [dia, meio, t] : [meio, tarde, t - 1], s = v * v * (3 - 2 * v); for (let c = 0; c < 4; c++) img.data[(y * w + x) * 4 + c] = a[y * 4 + c] * (1 - s) + b[y * 4 + c] * s; }
    g.putImageData(img, 0, 0); g.drawImage(tela(288, h, (c) => CARTOES["top-gear"].fundo(c)), w - 296, 0); g.drawImage(tela(330, h, (c) => CARTOES["super-mario-world"].fundo(c)), 0, 0);
  },
  montar(k, objeto, { console: con, controle: ctl, caixa }) {
    campina(k, objeto, false, -36, 1.4); pista(k, objeto, 1.4, 37); const sm = CARTOES["super-mario-world"], tg = CARTOES["top-gear"];
    caixa(-23.4, -3.4, .4, 1, sm.caixa); caixa(23.2, -3.4, -.3, 1, tg.caixa); con(.6, -1.2, -.36, 1.5); ctl(-7.4, 8.2, -.06, 1.16);
    O.portal(k, objeto(-11.4, 0, -7.6, { giro: -.12 }), 10.4); const o = objeto(-15.6, .5, 7.6, { giro: .4, esc: 1.06 }); O.ovo(k, o); o.rotation.z = -.1; ninho(k, objeto(-15.6, 0, 7.6, { esc: 1.06 }));
    [["#ffcf2e", -16.4], ["#35b84a", -13.6], ["#e5352b", -10.8], ["#2f6fe4", -8]].forEach(([c, x], i) => O.blocoExclama(k, objeto(x, 14.6 + (i % 2) * .5, -6.6, { giro: -.12 }), c));
    const ch = objeto(-15.8, 6.8, -6, { giro: .2 }); ch.rotation.z = -.3; O.chave(k, ch); const p = objeto(-3.4, 14.2, -6, { giro: -.2, esc: 1.1 }); p.rotation.z = -.5; O.pena(k, p); [[-6.4, 9.6, .4], [-.6, 17, -.3]].forEach(([x, y, giro]) => O.moeda(k, objeto(x, y, -6, { giro })));
    [[-29, 6.4, "#ff5fa2"], [-27, 8.8, "#fff6dc"], [-20.4, 9.4, "#ff5fa2"]].forEach(([x, z, c]) => O.flor(k, objeto(x, 0, z), c));
    O.esportivo(k, objeto(11.2, 0, 7.8, { giro: 1.06, esc: 1.06 }), "#e02d2a", "#fff6dc"); O.esportivo(k, objeto(23.4, 0, 7.6, { giro: .98, esc: 1.06 }), "#2a63dc", "#fff6dc"); O.bandeirada(k, objeto(9.6, 0, -8.4), 14.4); O.semaforo(k, objeto(16, 0, -6.6, { esc: .95 }), 8.4); O.taca(k, objeto(13, 0, -4.6, { giro: -.2, esc: .92 }));
  },
};

export async function cartao(nome) {
  const j = nome === "super-nintendo" ? DUPLA : CARTOES[nome], L = j.largura ?? LARGURA, { cena, objeto, k } = maquete(j.luz), con = new T.Group(); await console3d(con, j.console, j.etiqueta);
  let gc, gk;
  j.montar(k, objeto, {
    caixa: (x, z, giro, esc = 1, capa = j.caixa) => caixaDoJogo(k, objeto(x, 0, z, { giro, esc, traco: 2 }), capa),
    console: (x, z, giro, esc = 1) => { gc = objeto(x, 0, z, { giro, esc, traco: 2 }); gc.add(con); return gc; },
    controle: (x, z, giro, esc = 1, { plano, ...opcoes } = {}) => { gk = objeto(x, plano ? 0 : .9, z, { giro, esc, traco: 2, ordem: "YXZ" }); if (!plano) gk.rotation.x = .46; controle(k, gk, j.controle, opcoes); return gk; },
  });
  if (j.fio) { // cabo do controle até a tomada do console
    cena.updateMatrixWorld(true); const [de, ate] = j.fio, tras = Math.sign(ate[2]), a = gk.localToWorld(new T.Vector3(...de)), a2 = gk.localToWorld(new T.Vector3(de[0], de[1] + .3, de[2] - 1.5)), b = gc.localToWorld(new T.Vector3(...ate)), b2 = gc.localToWorld(new T.Vector3(ate[0], .25, ate[2] + tras * 2));
    const m = new T.Vector3((a2.x + b2.x) / 2, .22, (a2.z + b2.z) / 2); k.cabo(objeto(), [a, a2.setY(Math.max(.3, a2.y * .5)), m, b2, b].map((v) => v.toArray()), .2, O.cor("#2a2935", .5));
  }
  const larg = U * L / LARGURA, alt = U * A / LARGURA, camera = new T.OrthographicCamera(-larg / 2, larg / 2, alt / 2, -alt / 2, .1, 200), el = .47;
  camera.position.set(0, Math.sin(el) * 80, Math.cos(el) * 80); camera.lookAt(0, 0, 0); camera.position.y += 8.2;
  const frente = pixelar(cena, camera, L, A), fundo = tela(L, A, (g) => { if (j.ceu && L === LARGURA) F.ceu(g, L, A, j.ceu); j.fundo(g, L, A); });
  return reduzir([fundo, frente], L > LARGURA ? 128 : 80);
}
