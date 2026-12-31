import { novos, tabuas, impressao, escrever, liso2, cartaz } from "../moveis-novos.js";
import * as CONTROLES from "../controles-novos.js";

// Parede clara com lambri de madeira pintada na parte de baixo
const parede = () => liso2(768, 768, (g, w) => { g.fillStyle = "#8fd0c4"; g.fillRect(0, 0, w, w); g.fillStyle = "#9ddace"; for (let x = 0; x < w; x += 96) g.fillRect(x, 0, 48, w); g.fillStyle = "#7cbfb3"; for (let x = 0; x < w; x += 48) g.fillRect(x, 0, 2, w); });
// Rua do bairro num fim de tarde, com pipas no céu
const rua = () => impressao(768, 768, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h * .7); [[0, "#3f9ae8"], [.6, "#a8dcf6"], [1, "#fff0c4"]].forEach(([p, q]) => c.addColorStop(p, q)); g.fillStyle = c; g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffffff"; [[120, 130, 70], [180, 150, 60], [560, 90, 60], [620, 108, 70]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * .36, 0, 0, 7); g.fill(); }); g.fillStyle = "#5aa06a"; g.beginPath(); g.ellipse(200, 560, 420, 160, 0, 0, 7); g.ellipse(700, 580, 320, 190, 0, 0, 7); g.fill();
  [["#f2b84a", 0, 420, 200], ["#e8705a", 190, 460, 190], ["#fff0d0", 372, 400, 190], ["#6fb0e0", 552, 450, 220]].forEach(([q, x, y, l]) => { g.fillStyle = q; g.fillRect(x, y, l, h); g.fillStyle = "#b5522e"; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + l / 2, y - 70); g.lineTo(x + l + 14, y); g.fill(); g.fillStyle = "#3a5a7a"; [[.18, .1], [.6, .1]].forEach(([a, b]) => { g.fillRect(x + l * a, y + 50 + b * 40, l * .24, 70); g.fillStyle = "#ffffff"; g.fillRect(x + l * a - 5, y + 118 + b * 40, l * .24 + 10, 8); g.fillStyle = "#3a5a7a"; }); });
  g.fillStyle = "#8a8f98"; g.fillRect(0, 690, w, 80); g.strokeStyle = "#2a2a30"; g.lineWidth = 3; [[330, 470], [350, 500]].forEach(([a, b]) => { g.beginPath(); g.moveTo(0, a); g.quadraticCurveTo(w / 2, b - 60, w, a - 20); g.stroke(); });
  [["#d8302a", "#ffd23f", 330, 180], ["#1f9a4a", "#ffffff", 470, 250]].forEach(([a, b, x, y]) => { g.fillStyle = a; g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x + 28, y - 6); g.lineTo(x, y + 36); g.lineTo(x - 28, y - 6); g.fill(); g.fillStyle = b; g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x + 28, y - 6); g.lineTo(x, y + 36); g.fill(); g.strokeStyle = a; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y + 36); g.quadraticCurveTo(x + 24, y + 70, x - 4, y + 104); g.stroke(); });
});
const cartazCopa = () => cartaz("#1f8a48", (g, w, h) => {
  g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(w / 2, 40); g.lineTo(w - 24, 250); g.lineTo(w / 2, 460); g.lineTo(24, 250); g.fill(); g.fillStyle = "#2b5fc9"; g.beginPath(); g.arc(w / 2, 250, 116, 0, 7); g.fill(); g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(w / 2, 250, 74, 0, 7); g.fill(); g.fillStyle = "#1b1b1f"; const p = (x, y, r) => { g.beginPath(); for (let i = 0; i < 5; i++) g.lineTo(x + Math.cos(i * 1.257 - 1.57) * r, y + Math.sin(i * 1.257 - 1.57) * r); g.fill(); }; p(w / 2, 250, 28); for (let i = 0; i < 5; i++) p(w / 2 + Math.cos(i * 1.257 - 1.57) * 66, 250 + Math.sin(i * 1.257 - 1.57) * 66, 16);
}, "ITÁLIA 90", "#ffffff");

// Quarto de menino durante a Copa de 1990: bandeirinhas, pipa, álbum e futebol de botão.
export default function quartoDaCopa(kit, tela) {
  const k = novos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, parede(), { u: 19 });
  k.mesa(c, tabuas({ cores: ["#d9a05c", "#d39752", "#dea764"], escuro: "#8a5426", claro: "#f2c98a", n: 4, semente: 12 }), { baixo: "#b87a3c", puxador: "#f6f1e4" });
  k.janela(c, 14, 14, -15.6, 9.4, -22.8, rua(), { cor: "#fffaf0", forca: 1.1 });
  k.bandeirinhas(c, -30, -3, 26.5, -21.6, ["#1f9a4a", "#ffd23f", "#2b5fc9"], { barriga: 2.4, n: 15 }); k.bandeirinhas(c, -3, 28, 26.5, -21.6, ["#ffd23f", "#1f9a4a", "#ffffff"], { barriga: 2.8, n: 16 });
  k.pipa(c, 19, 17, -22.6, ["#d8302a", "#ffd23f", "#ffffff"], { t: 5.4, giro: -.34 });
  k.quadro(c, 7.4, 9.8, cartazCopa(), -4, 15.4, -22.8, { giro: -.03 });
  // TV brasileira dos anos 80, com o seletor de canais e o alto-falante do lado
  const corpo = plastico("#3a3631", .44), t = k.televisor(c, tela, { x: 5.2, z: -9, giro: -.1, w: 20.6, h: 14.8, d: 12.6, tela: [13.6, 10.2, -2.1, 7.9], corpo, aro: plastico("#15130f", .4), canto: .6, abaulado: .55 });
  k.caixa(t, 4.3, 12.8, .12, metal("#b9b4aa", .4), 7.6, .9, .02, null, .08); k.seletor(t, 7.6, 11.4, 1.5, ["2", "4", "5", "7", "9", "11", "13"]); k.seletor(t, 7.6, 7.6, 1.2, ["U", "H", "F"], { cor: "#3a342c" }); k.grade(t, 9, 6.35, 1.6, .16, { h: 3.2, passo: .31, emLinha: true, w: .14 }); k.letreiro(t, "COLOR 20", .5, "#d9d2c2", -6.4, 1.3, .06, { de: "frente", espaco: 4 }); k.tubo(t, .14, .06, luz("#ff3b26", 1), 5.9, 5.2, .15).rotation.x = Math.PI / 2;
  const av = k.plugues(t, 2.2, 1.5, .12, ["#e8b71e", "#e9e6df", "#c22a22"]); k.antena(c, 8.6, 14.9, -13, { t: .8, palha: true });
  // Futebol: a bola, os botões, a trave, o álbum e as figurinhas
  k.futebol(c, -13.2, -8.4, 3.1); k.trave(c, 15.8, -2.8, -1, 5.2);
  k.botoes(c, [[12.6, .8, "#1f9a4a", 9], [14.8, 3.2, "#1f9a4a", 7], [11.8, 4.6, "#ffd23f", 10], [15.6, 6.4, "#d8302a", 5]]); k.gudes(c, [[13.6, 1.9, .3, "#f3efe4"]]);
  k.album(c, -14.2, 1.6, .5, "#1f8a48", "COPA 90"); k.figurinhas(c, [[-10.4, 6.8, .5], [-12.6, 8, -.3], [-9.2, 8.8, 1.3], [-13.9, .6, .2, .33]]);
  const fio = k.controle(c, CONTROLES.master, 6.4, 8, -.22, .86, [.5, 1.5]);
  return {
    fundo: "#2c5a52", ceu: ["#fff3d6", "#7a9a7c", .98], sol: { cor: "#fff0cc", forca: 2.7, de: [-12, 17, 9], suave: 3 },
    pontos: [["#ffd98a", 240, -15, 14, 3, 40], ["#a8e6ff", 150, 17, 16, 5, 42]],
    reflexo: { parede: "#8fd0c4", mesa: "#d9a05c", teto: "#ffffff", lado: "#fff0cc", outro: "#c4ecff", forca: .4 },
    vista: { x: .4, y: 7, z: -4, alto: 27.5, largo: 28.5, elev: .27, nitido: 15 },
    tv: { frente: [4.2, 8, -11.4], brilho: 130 },
    cabo: { cor: "#1c1a20", caminho: [[8.6, .19, -3.2], [10, .19, -1], [10.8, .19, -3.2], ...av] },
    controle: { cor: "#1c1c20", plugue: "#1c1c20", raio: .14, caminho: [[4.6, .17, 5.4], ...fio] },
  };
}
