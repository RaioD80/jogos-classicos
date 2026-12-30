import { SphereGeometry, TorusGeometry, LatheGeometry, Vector2 } from "../lib/three.js";
import { redondo, comFuros } from "../pecas.js";
import { pintura, impressao, escrever, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Raquete de tênis encostada na parede.
function raquete(k, pai, x, z, giro, cor) {
  const g = k.grupo(pai, x, 0, z, giro); g.rotation.set(-.2, giro, -.1, "YXZ"); const m = k.liso(cor, .24), aro = k.por(g, new TorusGeometry(3.3, .3, 12, 70), m, 0, 14, 0); aro.scale.set(1, 1.26, 1);
  k.caixa(g, .7, 5, .6, m, 0, 5.6, 0, null, .2); [-1, 1].forEach((l) => k.cabo(g, [[l * .2, 8.6, 0], [l * .7, 9.6, 0], [l * 1.7, 10.4, 0]], .26, m)); k.tubo(g, .52, 5.8, k.borracha("#26262b"), 0, 0, 0, null, .46, .1); k.repetir(g, k.gTubo(.55, .1, .55, .03), k.borracha("#3b3b42"), Array.from({ length: 9 }, (_, i) => [0, .5 + i * .56, 0, 0, .3]));
  const fio = k.liso("#f6f3e6", .5), f = []; for (let i = -6; i <= 6; i++) { const a = i * .48, b = Math.sqrt(1 - (a / 3.2) ** 2) * 4.05; f.push([a, 14 - b, 0, b * 2]); } f.forEach(([a, y, z2, h]) => k.caixa(g, .045, h, .045, fio, a, y, z2, null, .01)); for (let i = -8; i <= 8; i++) { const b = i * .48, a = Math.sqrt(1 - (b / 4.05) ** 2) * 3.2; k.caixa(g, a * 2, .045, .045, fio, 0, 14 + b, .03, null, .01); }
}
const pino = (k, pai, x, z, t = 1) => { const g = k.grupo(pai, x, 0, z, 0, t); k.por(g, new LatheGeometry([[0, 0], [.95, 0], [1.05, .15], [1.5, 1.6], [1.62, 2.6], [1.35, 4], [.72, 5.6], [.66, 6.2], [.86, 7], [.8, 7.7], [.5, 8.15], [0, 8.25]].map((p) => new Vector2(...p)), 44), k.liso("#f6f3ea", .16), 0, 0, 0); [[5.35, .84], [5.85, .72]].forEach(([y, r]) => k.tubo(g, r, .26, k.liso("#d8302a", .25), 0, y, 0, null, r - .06, .04)); k.encostar(pai, 2.9 * t, 2.9 * t, x, z); };
// Desenho de criança preso com fita.
const desenho = (tipo) => impressao(420, 330, (g, w, h) => {
  g.fillStyle = "#fffdf4"; g.fillRect(0, 0, w, h); g.lineWidth = 9; const l = (cor, ...p) => { g.strokeStyle = cor; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  if (tipo) { g.fillStyle = "#ffcf3a"; g.beginPath(); g.arc(70, 66, 34, 0, 7); g.fill(); for (let i = 0; i < 9; i++) l("#ffb01f", [70 + Math.cos(i * .7) * 46, 66 + Math.sin(i * .7) * 46], [70 + Math.cos(i * .7) * 66, 66 + Math.sin(i * .7) * 66]); g.fillStyle = "#e85a3a"; g.fillRect(190, 160, 130, 110); g.fillStyle = "#7a4ac0"; g.beginPath(); g.moveTo(170, 164); g.lineTo(255, 84); g.lineTo(340, 164); g.fill(); g.fillStyle = "#4a8ad8"; g.fillRect(214, 190, 34, 34); g.fillStyle = "#6a3a1e"; g.fillRect(268, 204, 32, 66); l("#5fb83a", [16, 278], [90, 268], [180, 280], [300, 272], [404, 280]); }
  else { [[90, 96, "#e85a3a", 1], [190, 80, "#3f8ae0", 1.14], [286, 130, "#5fb83a", .8], [358, 150, "#f09a1c", .66]].forEach(([x, y, c, t]) => { g.lineWidth = 9; g.fillStyle = "#f4c79a"; g.beginPath(); g.arc(x, y, 26 * t, 0, 7); g.fill(); l("#3a2a1e", [x - 9 * t, y - 4], [x - 8 * t, y - 4]); l("#3a2a1e", [x + 8 * t, y - 4], [x + 9 * t, y - 4]); g.strokeStyle = "#c8342a"; g.lineWidth = 5; g.beginPath(); g.arc(x, y + 5, 10 * t, .3, 2.8); g.stroke(); g.fillStyle = c; g.beginPath(); g.moveTo(x, y + 26 * t); g.lineTo(x + 36 * t, y + 112 * t); g.lineTo(x - 36 * t, y + 112 * t); g.fill(); g.lineWidth = 9; l(c, [x - 48 * t, y + 74 * t], [x, y + 46 * t], [x + 48 * t, y + 74 * t]); l("#3f4a66", [x - 14 * t, y + 112 * t], [x - 14 * t, y + 150 * t]); l("#3f4a66", [x + 14 * t, y + 112 * t], [x + 14 * t, y + 150 * t]); }); escrever(g, "MINHA FAMILIA", w / 2, 296, 330, 44, "#7a4ac0"); }
});

// Sala de família em 2006, dia claro: móvel branco, raquete, pinos de boliche de brinquedo e desenhos na parede.
export default function salaClara(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [3.6, -9.6];
  k.parede(c, pintura("#eccb74", 29)); k.caixa(c, 150, 1.1, .6, plastico("#f2eee2", .5), 0, 25, -22.9);
  k.mesa(c, pintura("#4a9aa6", 31), { baixo: "#3a7f8a", rough: .34, puxador: "#c9ccd1" });
  k.janela(c, 15, 15.6, -10.6, 7.6, -22.8, impressao(760, 800, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#5cb8ee"); d.addColorStop(.7, "#cdeefb"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; [[150, 150, 1], [560, 250, .8], [360, 90, .6]].forEach(([x, y, t]) => [[0, 0, 60], [58, 10, 46], [-56, 14, 42], [20, -26, 44]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a * t, y + b * t, r * t, 0, 7); g.fill(); }));
    g.fillStyle = "#e85a3a"; g.beginPath(); g.moveTo(420, 210); g.lineTo(470, 290); g.lineTo(410, 370); g.lineTo(366, 286); g.fill(); g.fillStyle = "#ffcf3a"; g.beginPath(); g.moveTo(420, 210); g.lineTo(414, 292); g.lineTo(366, 286); g.fill(); g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.beginPath(); g.moveTo(410, 370); g.bezierCurveTo(380, 470, 470, 520, 400, 660); g.stroke();
    ["#8fd06a", "#6cb84e"].forEach((cor, j) => { g.fillStyle = cor; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 610 + j * 70); g.quadraticCurveTo(w * (.3 + j * .4), 520 + j * 80, w, 640 + j * 50); g.lineTo(w, h); g.fill(); });
  }), { cor: "#fbf8ef", forca: 1.12 });
  [-19.6, -1.6].forEach((x) => k.cortina(c, 3.6, 19, x, 5.6, -21.5, plastico("#f0703a", .85, .1), { pregas: 4 })); const vara = k.tubo(c, .26, 24, metal("#d9dce0", .25), -22.6, 24.4, -21.4); vara.rotation.z = -Math.PI / 2;
  [[desenho(0), 17.6, 18.6, .05], [desenho(1), 18.8, 11.4, -.06]].forEach(([m, x, y, r]) => { const q = k.quadro(c, 7.4, 5.8, m, x, y, -22.8, { giro: r }); [-1, 1].forEach((l) => k.chapa(q, 1.5, .6, k.mapa(pintura("#8fe0c8", 3), .5), l * 3.2, 2.7, .16, { rz: l * -.7 })); });
  // TV de moldura clara, com a barra de sensor em cima
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.05, w: 21.6, borda: .95, queixo: 1.7, d: 2.2, cor: "#dfe1e2", aspero: .22, corpo: "#c9ccd0", corPe: "#c9ccd0" }), topo = t.base + t.H;
  k.caixa(t.g, 5.4, .42, .6, plastico("#1b1c20", .4), -.4, topo - .01, -.3, null, .1); k.caixa(t.g, 5, .22, .04, liso("#0a0a0c", .1), -.4, topo + .09, .01, null, .02); k.cabo(t.g, [[-3.1, topo + .2, -.4], [-4.6, topo + .16, -.5], [-6, topo + .1, -.9], [-6.4, topo - 1.6, -1.6]], .06, plastico("#1b1c20", .6));
  k.letreiro(t.g, "HD READY", .42, "#7d8188", 0, t.base + .82, .01, { de: "frente", peso: 700, espaco: 4 }); k.caixa(t.g, .26, .26, .05, luz("#6fe04a", 1.4), 10, t.base + .7, .01, null, .08);
  raquete(k, c, -14.4, -19, .16, "#2f7fd0"); pino(k, c, 13.8, -7.4, .92); pino(k, c, 16.9, -8.6, .92); const bola = k.por(c, new SphereGeometry(1.9, 40, 28), liso("#7a3ac0", .1), 15.4, 1.9, -3.4); [[-.3, 1.62, .75], [.35, 1.66, .7], [.05, 1.36, 1.2]].forEach(([a, b, d]) => k.por(c, new SphereGeometry(.2, 14, 10), liso("#1d0d33", .8), 15.4 + a, 1.9 + b, -3.4 + d)); bola.castShadow = true; k.encostar(c, 3.2, 3.2, 15.4, -3.4);
  // Bola de tênis
  const tn = k.grupo(c, -8.4, 1.15, 5.8); k.por(tn, new SphereGeometry(1.15, 36, 24), k.borracha("#d3e84a"), 0, 0, 0); const risco = k.por(tn, new TorusGeometry(.98, .05, 8, 60), k.borracha("#f8f6ea"), 0, .34, .5); risco.rotation.set(.9, .4, 0); k.encostar(c, 2, 2, -8.4, 5.8);
  k.capas(c, -10.6, -8, .3, [["#2fa8dc", "FESTA NA PRAIA"], ["#f07a1c", "PINTURA"], ["#5fb83a", "MINIGOLFE"], ["#d83a6a", "DANÇA", -.12]], { cor: "#f4f2ea", tarja: "#c9ccd1" });
  // Fruteira
  const fr = k.grupo(c, -13.4, 0, -.6); k.torno(fr, [[0, 0], [1.5, 0], [1.6, .3], [2.9, 1.7], [3.1, 1.75], [3, 1.9], [2.6, 1.7], [0, .7]], liso("#ffffff", .14)); [["#f59a1c", 0, 1.9, .9, 1.25], ["#f59a1c", -1.2, 1.9, -.6, 1.2], ["#7cc63a", 1.2, 1.95, -.5, 1.2], ["#e23a2e", .1, 3.1, -.1, 1.15]].forEach(([cor, x, y, z, r]) => { k.por(fr, new SphereGeometry(r, 30, 20), plastico(cor, .4, .08), x, y, z); k.tubo(fr, .07, .34, plastico("#5a3a1e", .8), x, y + r - .08, z); }); k.encostar(c, 5.4, 5.4, -13.4, -.6);
  k.controle(c, CONTROLES.wii, 7.4, 6.6, -.3, .94, [0, 0]);
  return {
    fundo: "#d9bb6c", ceu: ["#ffffff", "#7a9a90", .82], sol: { cor: "#fff1d0", forca: 2.7, de: [-14, 18, 8], suave: 2.6 },
    pontos: [["#cfeeff", 170, -16, 15, -12, 42], ["#ffe9c0", 130, 16, 15, 6, 44]],
    reflexo: { parede: "#f0dca0", mesa: "#5aa9b4", teto: "#ffffff", lado: "#e6f6ff", outro: "#ffe9bd", forca: .46 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .5, 9, -6], brilho: 110 },
    cabo: { cor: "#b3b6bb", plugue: "#b3b6bb", raio: .14, caminho: [[-3.4, .16, -7.6], [-3.6, .16, -10.6], [-1.4, .5, -13], [-.6, 3.4, -12.8]] },
  };
}
