import { SphereGeometry, TorusGeometry } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, sorteio } from "../pecas.js";
import { tabuas, impressao, escrever, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles.js";

// Porta de garagem: chapas deitadas, com a sombra de cada dobra.
const portao = () => liso2(512, 512, (g, w) => { for (let j = 0; j < 4; j++) { const y = j * 128, d = g.createLinearGradient(0, y, 0, y + 128); [["#7f9690", 0], ["#9db3ab", .1], ["#93aaa2", .5], ["#859c95", .84], ["#5f756f", .93], ["#40524e", .97], ["#7f9690", 1]].forEach(([c, p]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, y, w, 128); g.fillStyle = "#ffffff1c"; g.fillRect(0, y + 44, w, 3); g.fillStyle = "#0000001c"; g.fillRect(0, y + 47, w, 3); } });
const furos = () => impressao(900, 760, (g, w, h) => { g.fillStyle = "#c89a5e"; g.fillRect(0, 0, w, h); const a = sorteio(12); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? "#d8ad72" : "#b5874c"; g.globalAlpha = .3; g.fillRect(a() * w, a() * h, 10 + a() * 30, 3); } g.globalAlpha = 1; g.fillStyle = "#5c3f1f"; for (let y = 25; y < h; y += 42) for (let x = 24; x < w; x += 42) { g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); } });
const noite = () => impressao(300, 220, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#0d1a36"); d.addColorStop(1, "#2a4a7a"); g.fillStyle = d; g.fillRect(0, 0, w, h); const a = sorteio(5); g.fillStyle = "#dfe9ff"; for (let i = 0; i < 26; i++) g.fillRect(a() * w, a() * h * .8, 3, 3); g.fillStyle = "#0a1428"; g.fillRect(0, h - 34, w, 34); });

// Ferramentas penduradas no painel furado
function ferramentas(k, pai) {
  const aco = k.metal("#c9ced4", .28), v = k.plastico("#c8342a", .45), am = k.plastico("#e8b21c", .45), pau = k.plastico("#a8713e", .6, .14), preto = k.plastico("#1e1f23", .5), deita = (m) => { m.rotation.x = Math.PI / 2; return m; };
  { const g = k.grupo(pai, -4.6, 1.2, .3); g.rotation.z = .1; k.tubo(g, .3, 5.4, pau, 0, -4.2, .3, null, .36, .1); k.caixa(g, 2.7, 1.05, .9, aco, .1, 1, .3, null, .14); k.caixa(g, .7, .7, .7, aco, -1.5, 1.18, .3, null, .1); }
  { const g = k.grupo(pai, -1.5, 0, .3), s = new Shape(); s.moveTo(-.34, -3); s.lineTo(-.4, 2); s.quadraticCurveTo(-1.05, 2.3, -.9, 3.3); s.lineTo(-.36, 3); s.lineTo(-.36, 2.6); s.lineTo(.36, 2.6); s.lineTo(.36, 3); s.lineTo(.9, 3.3); s.quadraticCurveTo(1.05, 2.3, .4, 2); s.lineTo(.34, -3); s.quadraticCurveTo(0, -3.7, -.34, -3); deita(k.laje(g, comFuros(s, circulo(.2, 0, 2.9)), .26, aco, 0, 0, 0, null, .07)); }
  [[1, v, 4.6], [2.3, am, 3.8]].forEach(([x, m, h]) => { const g = k.grupo(pai, x, 2.4, .5); k.tubo(g, .4, 2, m, 0, -1, 0, null, .34, .16); k.tubo(g, .11, h - 1.6, aco, 0, -h + .5, 0); k.caixa(g, .3, .5, .08, aco, 0, -h + .2, -.04, null, .02); });
  { const g = k.grupo(pai, 4.4, -.4, .4); [-1, 1].forEach((l) => { k.cabo(g, [[l * .1, .6, 0], [l * .75, -.4, 0], [l * .9, -1.8, 0], [l * .55, -3, 0]], .26, v); }); const b = new Shape(); b.moveTo(-.55, .3); b.quadraticCurveTo(-.7, 1.4, -.1, 2.4); b.lineTo(.1, 2.4); b.quadraticCurveTo(.7, 1.4, .55, .3); deita(k.laje(g, b, .4, aco, 0, 0, -.2, null, .1)); deita(k.tubo(g, .22, .14, preto, 0, .8, .18)); }
  { const g = k.grupo(pai, 4.2, 4, .3); deita(k.laje(g, comFuros(circulo(1.15), circulo(.62)), .7, preto, 0, 0, 0, null, .08)); } deita(k.laje(pai, comFuros(circulo(1.05, -4.4, -4.4), circulo(.6, -4.4, -4.4)), .6, k.plastico("#3a8fd8", .4), 0, 0, .3, null, .08));
}
// Pizza na caixa aberta, já com fatias a menos
function pizza(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), papel = k.plastico("#c9a06c", .85, .14), dentro = k.plastico("#e6cfa4", .85, .1), massa = k.plastico("#d99a4a", .7, .25), queijo = k.plastico("#f2c14a", .5, .25), carne = k.plastico("#b8321f", .45, .2), folha = k.plastico("#3f8a3a", .6), azeitona = k.plastico("#22242a", .4), a = sorteio(6);
  k.caixa(g, 9, .1, 9, dentro, 0, .02, 0, null, .02); [[0, 4.45, 9, .1], [0, -4.45, 9, .1], [4.45, 0, .1, 9], [-4.45, 0, .1, 9]].forEach(([u, v, w, d]) => k.caixa(g, w, 1.1, d, papel, u, .02, v, null, .02)); const tampa = k.grupo(g, 0, 1.1, -4.5); tampa.rotation.x = -1.92; k.caixa(tampa, 9, .1, 9, papel, 0, 0, 4.5, null, .02); k.chapa(tampa, 8.8, 8.8, k.mapa(impressao(600, 600, (c, w, h) => { c.fillStyle = "#e6cfa4"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8342a"; c.beginPath(); c.arc(w / 2, h * .42, 150, 0, 7); c.fill(); c.fillStyle = "#fff3d6"; c.beginPath(); c.moveTo(w / 2 - 88, h * .33); c.quadraticCurveTo(w / 2, h * .27, w / 2 + 88, h * .33); c.lineTo(w / 2, h * .6); c.fill(); c.fillStyle = "#c8342a"; [[270, 220, 17], [326, 236, 17], [298, 290, 16]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); escrever(c, "PIZZA DA ESQUINA", w / 2, h * .82, 480, 66, "#c8342a"); }), .85), 0, -.012, 4.5, { rx: Math.PI / 2 });
  // Seis das oito fatias
  for (let i = 0; i < 6; i++) { const f = k.grupo(g, 0, .14, 0, i * Math.PI / 4 + .5), s = new Shape(), q = Math.PI / 4 - .05; s.absarc(0, 0, 3.7, .03, q, false); s.absarc(0, 0, .3, q, .03, true); k.laje(f, s, .3, queijo, 0, 0, 0, null, .04, 3); const b = new Shape(); b.absarc(0, 0, 4, .02, q, false); b.absarc(0, 0, 3.45, q, .02, true); k.laje(f, b, .55, massa, 0, 0, 0, null, .16, 5); [[2.6, .24], [2.4, .58], [1.4, .4]].forEach(([r, u]) => k.tubo(f, .44, .1, carne, Math.cos(u) * r, .28, -Math.sin(u) * r, null, .44, .04)); [[1.9, .2], [3, .42]].forEach(([r, u]) => { k.laje(f, comFuros(circulo(.2), circulo(.09)), .1, azeitona, Math.cos(u) * r, .3, -Math.sin(u) * r, null, .03); }); const h = k.caixa(f, .5, .05, .2, folha, Math.cos(.62) * 1.9, .3, -Math.sin(.62) * 1.9, null, .02); h.rotation.y = a() * 3; }
  k.encostar(pai, 9.4 * t, 9.4 * t, x, z, giro);
}
// Capacete de brinquedo, verde, com o visor dourado
function capacete(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), verde = k.plastico("#5d7a3a", .42, .1), claro = k.plastico("#7c9a4e", .42, .1), preto = k.plastico("#1f2124", .5), ouro = k.metal("#f2a92c", .12); k.tubo(g, 2, .4, preto, 0, 0, 0, null, 2.1, .12); k.tubo(g, 1.5, 1, preto, 0, .4, 0, null, 1.7, .1);
  k.por(g, new SphereGeometry(2.3, 40, 28).scale(1, 1.02, 1.14), verde, 0, 3.5, 0); k.por(g, new SphereGeometry(2.34, 40, 22, Math.PI * .5 - .92, 1.84, 1.18, .82).scale(1, 1.02, 1.17), ouro, 0, 3.5, .06).rotation.y = -Math.PI / 2 + Math.PI / 2; const aba = k.por(g, new TorusGeometry(2.36, .24, 12, 40, 2.1), claro, 0, 4.42, .1); aba.rotation.set(Math.PI / 2, 0, Math.PI / 2 - 1.05 - Math.PI / 2 + Math.PI / 2); aba.scale.set(1, 1.17, 1.3);
  k.caixa(g, .8, .4, 3.4, claro, 0, 5.62, -.2, null, .18); [-1, 1].forEach((l) => { const o = k.tubo(g, .86, .5, claro, l * 2.1, 3.3, -.2, null, .92, .14); o.rotation.z = -l * Math.PI / 2; const d = k.tubo(g, .46, .16, preto, l * 2.58, 3.3, -.2); d.rotation.z = -l * Math.PI / 2; const q = k.caixa(g, 1, 1.3, 1.6, claro, l * 1.32, 1.3, 1.5, null, .3); q.rotation.y = l * .5; }); k.caixa(g, 1.7, 1, .8, verde, 0, 1.3, 2.05, null, .28); k.repetir(g, k.gCaixa(.12, .5, .1, .03), preto, [-.5, -.25, 0, .25, .5].map((a) => [a, 1.55, 2.46])); k.encostar(pai, 4.6 * t, 4.8 * t, x, z, giro);
}

// Garagem em 2002, noite de festa LAN: portão, ferramentas, pizza, latas e cabo de rede.
export default function garagem(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [3, -8.8];
  k.parede(c, portao(), { u: 12, v: 12, rough: .6 }); k.mesa(c, tabuas({ cores: ["#b88c5a", "#c39867", "#ad814f", "#c9a06f"], escuro: "#7a5530", claro: "#dbb98a", semente: 88 }), { baixo: "#4a5a56", puxador: "#c9ced4", rough: .5 });
  [-26.4, -15.4, -4.4, 6.6, 17.6, 28.6].forEach((x) => { k.caixa(c, 7.4, 3.6, .3, plastico("#5f756f", .5), x, 18.6, -22.95, null, .1); k.chapa(c, 6.4, 2.7, k.acesa(noite(), .9), x, 20.4, -22.76); });
  const q = k.grupo(c, -13.4, 11.4, -22.6); k.chapa(q, 15, 12.6, k.mapa(furos(), .8), 0, 0, .1); [[0, 6.5, 15.8, .8], [0, -6.5, 15.8, .8], [-7.6, 0, .8, 13], [7.6, 0, .8, 13]].forEach(([x, y, w, h]) => k.caixa(q, w, h, .7, plastico("#7a5530", .6, .1), x, y - h / 2, .1, null, .1)); ferramentas(k, q);
  // Letreiro de néon
  { const g = k.grupo(c, 20.5, 12.2, -22.6, 0, .8), n = luz("#54f02a", 1.15), fio = (...p) => k.cabo(g, p, .2, n).castShadow = false; k.clarao(g, 22, 18, 0, 2.2, .06, "#4dff3a", .34); k.laje(g, comFuros(redondo(9.4, 6.4, .8, 0, -2.2), redondo(8.9, 5.9, .6, 0, -2.2)), .16, plastico("#1c1f22", .5), 0, 0, 0, null, .04).rotation.x = Math.PI / 2; const reta = (a, b, x, y) => fio([a, b, .5], [(a + x) / 2, (b + y) / 2, .5], [x, y, .5]); reta(-3.5, 4.2, -3.5, .5); reta(-3.5, .5, -1.7, .5); reta(-1.1, .5, .2, 4.2); reta(.2, 4.2, 1.5, .5); reta(-.6, 1.8, 1, 1.8); reta(2.1, .5, 2.1, 4.2); reta(2.1, 4.2, 3.9, .5); reta(3.9, .5, 3.9, 4.2); }
  // TV preta de tubo, com caixas de som dos lados
  const t = k.televisor(c, tela, { x: T[0], z: T[1], giro: -.07, w: 22.4, h: 14.8, d: 12.4, tela: [14.6, 10.95, 0, 8.5], corpo: plastico("#26272b", .42, .1), aro: plastico("#0f1012", .35), canto: .6, abaulado: .2 }); [-9.4, 9.4].forEach((x) => { k.caixa(t, 2.9, 10.8, .14, plastico("#17181b", .6), x, 3, .02, null, .4); k.repetir(t, k.gCaixa(2.4, .11, .06, .02), plastico("#303238", .5), Array.from({ length: 22 }, (_, i) => [x, 3.7 + i * .43, .16])); });
  k.letreiro(t, "TELA GRANDE 29", .38, "#a4a8b0", 2.2, 1.24, .03, { de: "frente", espaco: 4 }); k.caixa(t, .26, .26, .1, luz("#ff4a2a", 1.5), 7.4, 1.3, .02, null, .06); k.repetir(t, k.gCaixa(.7, .26, .12, .05), plastico("#3a3c43", .4), [0, 1, 2, 3].map((i) => [-5.4 + i * 1, 1.24, .06])); const av = k.plugues(t, -9.6, 1.6, .06, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Distribuidor de rede, com os cabos azuis
  { const g = k.grupo(c, -15.6, 0, -9.6, .3), azul = plastico("#2f7fe0", .45, .03); k.caixa(g, 6.4, 1.3, 3.4, plastico("#3a4a63", .45), 0, .08, 0, null, .14); k.caixa(g, 6.2, 1.06, .1, plastico("#d9dee6", .4), 0, .2, 1.7, null, .04); k.letreiro(g, "REDE 100", .3, "#3a4a63", -1.9, 1, 1.756, { de: "frente", peso: 800 }); [0, 1, 2, 3, 4].forEach((i) => { k.caixa(g, .66, .5, .06, liso("#0b0c0f", .8), -1.4 + i * .92, .32, 1.74, null, .02); k.caixa(g, .2, .1, .05, luz(i < 3 ? "#5dff4a" : "#2a5a2a", i < 3 ? 2 : .1), -1.4 + i * .92, .98, 1.75, null, .02); }); k.encostar(c, 6.6, 3.8, -15.6, -9.6, .3);
    const w = (...p) => { g.updateWorldMatrix(true, false); return p; }; [[-1.4, [[-1.5, .5, 2.6], [-2, .16, 4], [-5, .16, 5]]], [-.48, [[-.2, .5, 2.8], [2.6, .16, 5], [4.6, .16, 9], [3, .16, 14], [-1.4, .16, 17.6], [-6, .16, 19]]], [.44, [[.7, .5, 2.6], [2.4, .16, 3.8], [5, .16, 3.4], [6.6, .16, .4], [7.4, .16, -4]]]].forEach(([x, p]) => { k.caixa(g, .46, .4, .7, plastico("#dfe6ee", .3), x, .38, 2, null, .05); k.cabo(g, w([x, .56, 2.2], ...p), .16, azul); }); }
  k.capas(c, -12.5, -11, .2, [["#2f7d2c", "ANEL ESTELAR"], ["#c8342a", "NINJA DA NOITE"], ["#e08a1c", "RUA TURBO"], ["#2f5fc4", "GOL DE PLACA"], ["#6b3fb0", "MAR ABERTO", -.1]], { cor: "#4d9a2a", tarja: "#101114" });
  pizza(k, c, 15.2, .6, -.3, .84); k.lata(c, -9.4, 1.6, "#1d2a16", "#6fd42a", "ZAP", { giro: -1.35 }); k.lata(c, -12.6, 5, "#1d2a16", "#6fd42a", "ZAP", { giro: -1.8 }); { const g = k.grupo(c, -8, 1.04, 7.6, .5); g.rotation.z = Math.PI / 2; const l = k.lata(g, 0, 0, "#a8231f", "#ffd23f", "COLA", { giro: -1.2 }); l.position.y = -2.3; k.encostar(c, 4.8, 2.4, -8, 7.6, .5); }
  capacete(k, c, -14, -2, .5, .92);
  const fio = k.controle(c, CONTROLES.xbox, 7.4, 7.4, -.22, .86, [.6, 2]);
  return {
    fundo: "#3a4a46", ceu: ["#dff0ee", "#8a7a5c", .6], sol: { cor: "#f2fbff", forca: 2.1, de: [-7, 18, 9], suave: 3.4 },
    pontos: [["#58ff3a", 130, 19.5, 13, -16, 32], ["#d9f0ff", 150, -8, 20, -8, 44], ["#fff0dc", 90, 8, 13, 13, 32]],
    reflexo: { parede: "#93aaa2", mesa: "#cfa673", teto: "#f4ffff", lado: "#bfe0ff", outro: "#8dff6a", forca: .46 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .5, 9, -11], brilho: 140 },
    cabo: { cor: "#1c1a20", caminho: [[-2.6, .19, -5.6], [-5.4, .19, -5], [-7, .19, -4.6], ...av] },
    controle: { cor: "#1c1c20", plugue: "#26252a", raio: .15, caminho: [[1, .16, 6.4], [4.4, .16, 4.2], ...fio] },
  };
}
