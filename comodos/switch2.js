import { TorusGeometry, SphereGeometry } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { pintura, impressao, escrever, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

const branca = () => liso2(512, 512, (g, w) => { g.fillStyle = "#eceaf3"; g.fillRect(0, 0, w, w); g.fillStyle = "#e4e1ee"; for (let i = 0; i < 90; i++) g.fillRect((i * 97) % w, (i * 53) % w, 60 + (i * 31) % 160, 1.5); });
// Tapete de mesa amarelo, com as pontas quadriculadas e o desenho de uma pista.
const tapete = () => impressao(2048, 1000, (g, w, h) => {
  g.fillStyle = "#ffc632"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd45e"; for (let i = -4; i < 12; i++) { g.beginPath(); g.moveTo(i * 260, h); g.lineTo(i * 260 + 520, 0); g.lineTo(i * 260 + 610, 0); g.lineTo(i * 260 + 90, h); g.fill(); }
  g.lineCap = "butt"; const pista = () => { g.beginPath(); g.moveTo(-20, 250); g.bezierCurveTo(420, 60, 640, 320, 1024, 250); g.bezierCurveTo(1420, 180, 1560, 460, 1420, 640); g.bezierCurveTo(1300, 800, 1720, 940, 2080, 760); }; [["#ffffff", 196, []], ["#e8443a", 196, [40, 40]], ["#4a4d60", 164, []], ["#ffffff", 9, [46, 40]]].forEach(([cor, l, d]) => { g.strokeStyle = cor; g.lineWidth = l; g.setLineDash(d); pista(); g.stroke(); }); g.setLineDash([]);
  [0, w - 150].forEach((x) => { g.fillStyle = "#ffffff"; g.fillRect(x, 0, 150, h); g.fillStyle = "#1d1e28"; for (let j = 0; j < 20; j++) for (let i = 0; i < 3; i++) if ((i + j) % 2) g.fillRect(x + i * 50, j * 50, 50, 50); });
});
const cartaz = () => impressao(560, 720, (g, w, h) => {
  g.fillStyle = "#23a6e8"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd23f"; for (let i = 0; i < 12; i++) { g.save(); g.translate(w / 2, 330); g.rotate(i * Math.PI / 6); g.beginPath(); g.moveTo(-46, -700); g.lineTo(46, -700); g.lineTo(0, 0); g.fill(); g.restore(); } g.fillStyle = "#fff7e0"; g.beginPath(); g.arc(w / 2, 330, 210, 0, 7); g.fill();
  g.save(); g.translate(w / 2, 330); g.fillStyle = "#1d1e28"; [-1, 1].forEach((l) => { g.beginPath(); g.ellipse(l * 128, 82, 46, 62, 0, 0, 7); g.fill(); g.fillStyle = "#c9ccd8"; g.beginPath(); g.ellipse(l * 128, 82, 18, 26, 0, 0, 7); g.fill(); g.fillStyle = "#1d1e28"; }); g.fillStyle = "#e8443a"; g.beginPath(); g.roundRect(-112, 28, 224, 96, 34); g.fill(); g.fillStyle = "#ff8a7a"; g.beginPath(); g.roundRect(-96, 34, 192, 26, 13); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(0, 82, 34, 0, 7); g.fill(); escrever(g, "7", 0, 86, 60, 58, "#1d1e28");
  g.fillStyle = "#6b5cf0"; g.beginPath(); g.arc(0, -34, 76, Math.PI, 0); g.lineTo(76, 16); g.lineTo(-76, 16); g.fill(); g.fillStyle = "#ffffff"; g.fillRect(-14, -109, 28, 76); g.fillStyle = "#1d1e28"; g.beginPath(); g.roundRect(-66, -38, 132, 44, 20); g.fill(); g.fillStyle = "#7fd8ff"; g.beginPath(); g.roundRect(-54, -32, 56, 12, 6); g.fill(); g.restore(); g.fillStyle = "#1d1e28"; g.fillRect(0, 578, w, h); for (let j = 0; j < 2; j++) for (let i = 0; i < 28; i++) if ((i + j) % 2) { g.fillStyle = "#ffffff"; g.fillRect(i * 20, 578 + j * 20, 20, 20); } escrever(g, "GRANDE COPA", w / 2, 672, 500, 72, "#ffd23f");
});
// Kart de brinquedo com um bichinho de capacete.
function kartinho(k, pai, x, z, giro, t, cor, pelo, orelha, y = .07) {
  const g = k.grupo(pai, x, y, z, giro, t), m = k.liso(cor, .16), preto = k.plastico("#1b1c22", .6), claro = k.plastico("#eceef4", .35), couro = k.plastico(pelo, .7, .12), s = new Shape();
  s.moveTo(-2.3, -1.05); s.lineTo(.6, -1.15); s.bezierCurveTo(1.6, -1.05, 2.7, -.7, 2.9, -.35); s.quadraticCurveTo(3.1, 0, 2.9, .35); s.bezierCurveTo(2.7, .7, 1.6, 1.05, .6, 1.15); s.lineTo(-2.3, 1.05); s.quadraticCurveTo(-2.6, 0, -2.3, -1.05);
  k.laje(g, s, .82, m, 0, .34, 0, null, .28, 5); k.caixa(g, 1.7, .3, 1.5, preto, -.7, 1.06, 0, null, .1); k.caixa(g, .5, 1.3, 1.5, m, -1.9, .9, 0, null, .18); k.laje(g, circulo(.44), .03, claro, 1.75, 1.15, 0, null, .01); k.letreiro(g, "7", .5, "#1d1e28", 1.75, 1.19, 0, { peso: 800 }).rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
  [[-1.75, .72, .68], [1.65, .58, .56]].forEach(([a, r, l]) => [-1, 1].forEach((d) => { const p = k.tubo(g, r, l, preto, a, r, d * (1.12 + (l < .6 ? -.08 : .02)), null, r, .16); p.rotation.x = d * Math.PI / 2; const c = k.tubo(g, r * .54, .05, claro, a, r, d * (1.12 + l), null, r * .54, .02); c.rotation.x = d * Math.PI / 2; })); [-.55, .55].forEach((d) => { const e = k.tubo(g, .17, .7, k.prateado("#d9dce4"), -2.3, .9, d, null, .17, .04); e.rotation.z = Math.PI / 2 + .3; });
  k.tubo(g, .5, 1, m, -.85, 1.1, 0, null, .62, .2); k.por(g, new SphereGeometry(.84, 28, 20), couro, -.8, 2.72, 0); const cap = k.por(g, new SphereGeometry(.93, 32, 16, 0, Math.PI * 2, 0, Math.PI * .5), k.liso("#f4f5fa", .15), -.84, 2.8, 0); cap.rotation.z = .16; const faixa = k.por(g, new TorusGeometry(.92, .1, 8, 40, Math.PI), k.liso(cor, .2), -.84, 2.8, 0); faixa.rotation.z = .16; k.laje(g, circulo(.4), .3, k.plastico("#fff4e6", .7), -.16, 2.5, 0, null, .12, 4).rotation.z = -Math.PI / 2; k.por(g, new SphereGeometry(.12, 12, 10), preto, .22, 2.58, 0); [-.33, .33].forEach((d) => k.por(g, new SphereGeometry(.1, 12, 10), preto, -.06, 2.86, d));
  [-1, 1].forEach((l) => { if (orelha === "ponta") { const o = k.tubo(g, .02, .8, couro, -.95, 3.34, l * .54, null, .3, .01); o.rotation.x = l * .3; } else k.por(g, new SphereGeometry(.3, 16, 12), couro, -.95, 3.56, l * .56); k.cabo(g, [[-.8, 1.9, l * .5], [-.2, 1.7, l * .62], [.3, 1.72, l * .3]], .15, m); }); const v = k.por(g, new TorusGeometry(.36, .07, 8, 28), preto, .36, 1.74, 0); v.rotation.set(0, Math.PI / 2, 0); v.rotation.x = 0; k.encostar(pai, 5.6 * t, 3.4 * t, x, z, giro, y + .012);
}
function trofeu(k, pai, x, z, t) {
  const g = k.grupo(pai, x, 0, z, -.2, t), ouro = k.metal("#f2bd3c", .2); k.caixa(g, 2.9, .9, 2.9, k.liso("#1d1e26", .25), 0, 0, 0, null, .14); k.caixa(g, 1.7, .4, .04, ouro, 0, .26, 1.45, null, .02); k.torno(g, [[0, .9], [1.15, .9], [1.15, 1.05], [.62, 1.3], [.28, 1.75], [.26, 2.2], [.46, 2.4], [.3, 2.6], [.7, 2.95], [1.35, 3.6], [1.6, 4.5], [1.72, 5.5], [1.84, 5.62], [1.72, 5.7], [1.58, 5.5], [1.44, 4.5], [1.15, 3.7], [0, 3.2]], ouro, 0, 0, 0, 56);
  [-1, 1].forEach((l) => { k.cabo(g, [[l * 1.6, 5.1, 0], [l * 2.3, 5.2, 0], [l * 2.5, 4.4, 0], [l * 2, 3.6, 0], [l * 1.3, 3.5, 0]], .13, ouro); }); const e = new Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .3 : .68; i ? e.lineTo(Math.cos(a) * r, Math.sin(a) * r) : e.moveTo(Math.cos(a) * r, Math.sin(a) * r); } k.laje(g, e, .1, k.liso("#fff3c4", .2), 0, 4.6, 1.52, null, .03).rotation.x = Math.PI / 2 + .12; k.encostar(pai, 3.4 * t, 3.4 * t, x, z);
}

// Quarto de corrida em 2025: parede violeta com painéis de luz, mesa branca e karts de brinquedo.
export default function quartoDeCorrida(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico } = k, T = [2.6, -9.6];
  k.parede(c, pintura("#7f70d8", 61)); k.mesa(c, branca(), { baixo: "#d9d5ea", rough: .34, puxador: "#6b5cf0" });
  k.chapa(c, 60, 1.5, k.mapa(liso2(400, 100, (g, w, h) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) { g.fillStyle = (i + j) % 2 ? "#23243a" : "#f4f2fb"; g.fillRect(i * 50, j * 50, 50, 50); } }), .8), 0, 3.4, -22.9).material.map.repeat.set(10, 1);
  // Painéis de luz de seis lados
  const hexa = (r) => { const s = new Shape(); for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 3; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return s; }, passo = 2.14; k.clarao(c, 26, 22, -14.6, 14, -22.85, "#c77dff", .5);
  [[0, 0, "#ff5ab4"], [1, .5, "#ff8a5a"], [1, -.5, "#a06bff"], [0, 1, "#ffc84a"], [-1, .5, "#ff5ab4"], [-1, -.5, "#5a8cff"], [2, 0, "#3fd8f0"], [2, 1, "#5a8cff"], [-2, 0, "#3fd8f0"], [0, -1, "#3fd8f0"]].forEach(([a, b, cor]) => { const x = -14.8 + a * passo * 1.5 * .866, y = 13.4 + b * passo * 1.5; k.laje(c, hexa(1.76), .3, plastico("#f4f2fb", .4), x, y, -22.86, null, .06).rotation.x = Math.PI / 2; k.laje(c, hexa(1.58), .06, k.luz(cor, 1.15), x, y, -22.58, null, .02).rotation.x = Math.PI / 2; });
  k.quadro(c, 6.6, 8.5, cartaz(), 20.8, 12.6, -22.7, { moldura: plastico("#f4f2fb", .4), giro: .03 });
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.045, w: 22, borda: .36, queixo: .7, d: .9, cor: "#f1f0f6", aspero: .35, corpo: "#e2e0ec", y: 1.8, pe: "pes", corPe: "#f1f0f6", canto: .3 }); k.clarao(c, 38, 22, T[0], 10, -22.7, "#ff6ad0", .5); k.caixa(t.g, .24, .1, .04, k.luz("#8affc0", 1), 0, t.base + .26, .01, null, .02);
  // Tapete da mesa com a pista
  const p = k.grupo(c, .4, 0, 4, -.03), pano = k.mapa(tapete(), .85), q = k.laje(p, redondo(32, 15.6, .8), .07, pano, 0, 0, 0, null, .02), uv = q.geometry.attributes.uv, pos = q.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 32 + .5, .5 - pos.getZ(i) / 15.6);
  kartinho(k, c, -10.8, 5.6, .5, .92, "#e8443a", "#f28a3a", "ponta"); kartinho(k, c, 13.6, 1.4, 2.7, .86, "#2f8fe8", "#c98a56", "redonda"); trofeu(k, c, 16.8, -8, 1.06);
  k.capas(c, -9.8, -9.8, .34, [["#e8443a", "PISTA MALUCA"], ["#2f8a5a", "MACACO FORTE"], ["#6b5cf0", "METAL E GELO"], ["#e89a2a", "FAZENDA FELIZ"], ["#23243a", "CIDADE NEON", -.12]], { cor: "#d8262c", tarja: "#ffffff", alto: 6, fundo: 3.8 });
  // Cones de trânsito
  [[-15.6, -6.2, 1], [-13.4, -4.4, .72]].forEach(([x, z, e]) => { const g = k.grupo(c, x, 0, z, .3, e), l = plastico("#ff7a2a", .5), b = plastico("#ffffff", .5); k.caixa(g, 3.4, .34, 3.4, l, 0, 0, 0, null, .12); k.tubo(g, .92, 1.5, l, 0, .3, 0, null, 1.24, .05); k.tubo(g, .66, 1, b, 0, 1.78, 0, null, .92, .02); k.tubo(g, .3, 1.7, l, 0, 2.76, 0, null, .66, .12); k.encostar(c, 3.6 * e, 3.6 * e, x, z, .3); });
  k.controle(c, (a, g) => CONTROLES.pro(a, g, { cor: "#1d1d22", tampa: "#30313a", conversa: true }), 8, 7.6, -.22, .82, [.08, 0]);
  return {
    fundo: "#6558b8", ceu: ["#ffffff", "#a99cc8", .8], sol: { cor: "#fff6ea", forca: 2.1, de: [-9, 17, 10], suave: 3.6 },
    pontos: [["#ff7ad0", 90, -15, 14, -17, 28], ["#7ad8ff", 90, 18, 16, -14, 30], ["#ffffff", 90, 6, 14, 12, 32]],
    reflexo: { parede: "#9a8ce6", mesa: "#eceaf3", teto: "#ffffff", lado: "#ffd0ee", outro: "#c6ecff", forca: .44 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6], brilho: 80 },
    cabo: { cor: "#1d1d20", plugue: "#1d1d20", raio: .13, caminho: [[-3.4, .2, -6.6], [-2.6, .15, -9.8], [-.8, .4, -13], [1.6, 3.4, -12.6]] },
  };
}
