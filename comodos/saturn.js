import { novos, pintura, tabuas, impressao, escrever, cartaz } from "../moveis-novos.js";
import * as CONTROLES from "../controles-novos.js";

const estrelinhas = (g, w, h, n, semente) => { let s = semente; const a = () => (s = (s * 16807) % 2147483647) / 2147483647; g.fillStyle = "#ffffff"; for (let i = 0; i < n; i++) { g.globalAlpha = .4 + a() * .6; g.beginPath(); g.arc(a() * w, a() * h, 1 + a() * 2.6, 0, 7); g.fill(); } g.globalAlpha = 1; };
// Vila à noite, com a lua cheia e as casas enfeitadas
const vila = () => impressao(768, 768, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h); [[0, "#120f3a"], [.55, "#3a2f86"], [.8, "#7a55b4"], [1, "#c07ac0"]].forEach(([p, q]) => c.addColorStop(p, q)); g.fillStyle = c; g.fillRect(0, 0, w, h); estrelinhas(g, w, h * .6, 120, 77);
  const l = g.createRadialGradient(540, 190, 40, 540, 190, 230); l.addColorStop(0, "#fff2c4ff"); l.addColorStop(.35, "#fff2c455"); l.addColorStop(1, "#fff2c400"); g.fillStyle = l; g.fillRect(0, 0, w, h); g.fillStyle = "#fff4cc"; g.beginPath(); g.arc(540, 190, 84, 0, 7); g.fill(); g.fillStyle = "#f1dc9c"; [[510, 170, 20], [572, 222, 26], [560, 150, 12], [500, 232, 12]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  g.fillStyle = "#2a2160"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 500); g.quadraticCurveTo(200, 380, 420, 510); g.quadraticCurveTo(600, 420, w, 520); g.lineTo(w, h); g.fill();
  [["#4a2f6e", 20, 560, 190], ["#5e3a80", 230, 610, 170], ["#3f2a66", 420, 570, 180], ["#553676", 610, 620, 160]].forEach(([q, x, y, l2], n) => { g.fillStyle = q; g.fillRect(x, y, l2, h); g.fillStyle = "#1f1642"; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + l2 / 2, y - 74); g.lineTo(x + l2 + 14, y); g.fill(); g.fillStyle = "#ffd98a"; g.fillRect(x + 30, y + 40, 44, 54); g.fillRect(x + l2 - 74, y + 40, 44, 54); g.fillStyle = q; g.fillRect(x + 50, y + 40, 4, 54); g.fillRect(x + l2 - 54, y + 40, 4, 54); for (let i = 0; i < 11; i++) { const v = i / 10, px = x - 10 + (l2 + 20) * v, py = y - 70 * (1 - Math.abs(v - .5) * 2) + 8; g.fillStyle = ["#ff5a4a", "#ffd23f", "#6fe08a", "#7fc4ff"][(i + n) % 4]; g.beginPath(); g.arc(px, py, 6, 0, 7); g.fill(); } });
});
// Cartaz: um bobo da corte passa voando na frente da lua
const cartazLua = () => cartaz("#2a1f6e", (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#1c1450"); c.addColorStop(.7, "#8a4ab0"); c.addColorStop(1, "#f08ac0"); g.fillStyle = c; g.fillRect(0, 0, w, h); estrelinhas(g, w, h, 60, 21); g.fillStyle = "#ffe9a8"; g.beginPath(); g.arc(w / 2, 220, 140, 0, 7); g.fill();
  g.fillStyle = "#5a1f9e"; g.save(); g.translate(w / 2 - 6, 226); g.rotate(-.3); g.beginPath(); g.moveTo(-150, 6); g.lineTo(-40, -22); g.lineTo(60, -26); g.lineTo(150, -8); g.lineTo(60, 16); g.lineTo(-40, 14); g.lineTo(-150, 34); g.fill(); g.beginPath(); g.arc(84, -34, 26, 0, 7); g.fill(); g.beginPath(); g.moveTo(62, -48); g.quadraticCurveTo(40, -110, -10, -116); g.quadraticCurveTo(40, -90, 84, -40); g.quadraticCurveTo(116, -96, 156, -112); g.quadraticCurveTo(128, -60, 108, -44); g.fill(); g.fillStyle = "#ffd23f"; [[-14, -116], [160, -112]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); }); g.restore();
}, "VOAR À NOITE", "#fff2c4");

// Noite de Natal de 1996: árvore, luzinhas, presentes e o videogame novo já ligado.
export default function noiteDeNatal(kit, tela) {
  const k = novos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, pintura("#5a4aa0", 33)); [[-3.5, 23.5, .7, .2], [2, 25, .5, .6], [17.4, 23.6, .6, .1], [24.6, 22.4, .55, .4], [-24.5, 13, .6, .3]].forEach(([x, y, r, g]) => { const e = k.dePe(c, k.estrela(r), .1, plastico("#f4d875", .4), x, y, -22.9, .03); e.rotation.y = g; });
  k.mesa(c, tabuas({ cores: ["#8a4a2c", "#7f4227", "#955233"], escuro: "#3a180c", claro: "#c98456", n: 4, semente: 27 }), { baixo: "#5a2a18", puxador: "#d9b25a", rough: .34 });
  k.janela(c, 13.4, 14, -15.8, 9.2, -22.8, vila(), { cor: "#efe6d6", forca: 1 });
  k.quadro(c, 7.4, 9.8, cartazLua(), 20.4, 15.4, -22.7, { giro: .03 });
  k.lampadas(c, [[-31, 26, -21.8], [-22, 24.2, -21.6], [-12, 26.4, -21.8], [-3, 21.6, -21.6], [6, 25.4, -21.8], [14, 23.4, -21.6], [23, 26, -21.8], [31, 23.6, -21.6]], 36, ["#ff5a4a", "#ffd23f", "#5fe07a", "#6fb8ff", "#ff8ad0"], { r: .34, forca: 2, fio: "#1f4a2e" });
  // TV grafite, com o gorro pendurado no canto
  const corpo = plastico("#34343b", .42), t = k.televisor(c, tela, { x: 2.7, z: -8.8, giro: -.06, w: 19.6, h: 15.8, d: 13, tela: [14.8, 11.1, 0, 9.3], corpo, aro: plastico("#1b1b20", .4), canto: 1, quina: .4, abaulado: .4 });
  k.caixa(t, 14.6, 1.5, .1, plastico("#27272d", .5), 0, .9, .02, null, .24); [-6.2, 6.2].forEach((x) => k.grade(t, 12, x - 1.6, 1.25, .1, { h: .9, passo: .29, w: .12 })); k.letreiro(t, "TRINITÁRIA 29", .4, "#c9cad2", 0, 1.45, .13, { de: "frente", espaco: 3 }); k.caixa(t, .24, .24, .08, luz("#ff4a2e", 1.2), 3.6, 1.5, .1, null, .05); k.gorro(t, -8, 15.6, -2.6, .5, 1.02).rotation.z = .16;
  const av = k.plugues(t, -5.4, 1.65, .1, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Árvore, presentes e panetone
  k.arvoreDeNatal(c, -14.6, -9.4, 1.16);
  const papel = (fundo, tinta, desenho) => k.mapa(impressao(256, 256, (g, w) => { g.fillStyle = fundo; g.fillRect(0, 0, w, w); g.fillStyle = tinta; g.strokeStyle = tinta; g.lineWidth = 14; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 64 + 32, y = j * 64 + 32; if (desenho === "bola") { g.beginPath(); g.arc(x + (j % 2) * 20 - 10, y, 13, 0, 7); g.fill(); } else if (desenho === "risco") { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 64, 256); g.stroke(); } else { g.save(); g.translate(x, y); g.beginPath(); for (let q = 0; q < 10; q++) g.lineTo(Math.cos(q * .628 - 1.57) * (q % 2 ? 7 : 17), Math.sin(q * .628 - 1.57) * (q % 2 ? 7 : 17)); g.fill(); g.restore(); } } }), .5);
  k.presente(c, -10.4, -5.4, .3, [4.4, 3, 3.6], papel("#c9242a", "#ffe9a8", "bola"), "#ffd23f"); k.presente(c, -15.4, -2.4, -.25, [3.6, 2.2, 3.4], papel("#1f7a5a", "#ffffff", "estrela"), "#d8302a"); k.presente(c, -10.1, -5.5, .55, [2.8, 1.6, 2.6], papel("#2f5fc9", "#bfe0ff", "risco"), "#f3f0e8", { y: 3.05 }); k.presente(c, 15.8, -5.6, -.35, [4, 3.4, 4], papel("#7a3fb0", "#ffd23f", "estrela"), "#6fe0c0");
  k.panetone(c, 13.4, 1.4, .4, .86); k.vela(c, 16.8, -.4, 3.2, { cor: "#c9342a" }); [[-9.4, 3.6, "#ffd23f"], [-11.2, 5, "#d8302a"], [-8.6, 5.6, "#2f7de0"]].forEach(([x, z, cor]) => { k.por(c, new k.SphereGeometry(.72, 28, 20), liso(cor, .1), x, .72, z); k.tubo(c, .16, .2, metal("#d9b25a", .3), x, 1.4, z); k.encostar(c, 1.3, 1.3, x, z); });
  const fio = k.controle(c, CONTROLES.saturn, 7, 7.8, -.2, .84, [.5, 1.8]);
  return {
    fundo: "#1f1a48", ceu: ["#c9b8ff", "#6a3a24", .72], sol: { cor: "#ffd0a0", forca: 2.7, de: [11, 16, 9], suave: 4 },
    pontos: [["#ff8f6a", 260, -13, 12, 4, 38], ["#a9b2ff", 420, -15, 18, 6, 44], ["#ffd27a", 150, 16.8, 7, 2, 26], ["#ff7ad0", 90, 14, 22, -14, 30]],
    reflexo: { parede: "#6a58b8", mesa: "#8a4a2c", teto: "#d9ccff", lado: "#a9b4ff", outro: "#ffc48a", forca: .42 },
    vista: { x: .4, y: 7.4, z: -4, alto: 28, largo: 28.5, elev: .27, nitido: 15 },
    tv: { frente: [1.6, 9.4, -11.4], brilho: 140 },
    cabo: { cor: "#1c1a20", caminho: [[-6.6, .19, -3], [-8, .19, -1.2], [-7.4, .19, -3.2], ...av] },
    controle: { cor: "#1c1c20", plugue: "#1c1c20", raio: .14, caminho: [[5, .17, 5.2], ...fio] },
  };
}
