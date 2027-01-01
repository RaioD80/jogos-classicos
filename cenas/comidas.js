// Food Fight: o menino atravessa o refeitório até o sorvete, jogando comida nos cozinheiros que saem dos buracos. Cada rodada é calculada uma vez só.
import { registrar } from "../tela.js";

const L = 160, A = 120, DT = 1 / 30, TETO = 20, CHAO = 112, CONE = [13, 66], BURACOS = [[52, 38], [52, 68], [52, 98], [98, 38], [98, 68], [98, 98]], LUGARES = [[136, 36], [134, 100], [114, 54], [116, 86], [76, 32], [75, 54], [75, 84], [77, 104], [32, 40], [32, 96]], COMIDAS = ["banana", "tomate", "ervilha", "torta", "melancia"];
const sorteador = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647, preso = (v, a, b) => Math.max(a, Math.min(b, v)), longe = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/** Uma partida inteira. modo: normal, parado (sem controle) ou semtiro (o botão de jogar não responde). */
export function partida(semente, { fases = 3, dura = 60, modo = "normal" } = {}) {
  const r = sorteador(semente), quadros = []; let t = 0, fase = 0, pontos = 0, batidas = 0, acertos = 0, f = null, ultimo = 100;
  const buraco = (longeDe) => { const b = BURACOS.map(([x, y]) => ({ x, y })).filter((p) => !longeDe || longe(p, longeDe) > 34); return b[Math.floor(r() * b.length)] ?? { x: 52, y: 68 }; };
  const arma = () => { const soltos = [...LUGARES].sort(() => r() - .5); f = { t: 0, c: { x: 146, y: 66, d: -1, mao: null, espera: 0, sujo: 0 }, fim: 0, tombo: 0, voa: [], borroes: [], chefes: Array.from({ length: Math.min(4, 2 + fase) }, (_, i) => ({ i, modo: "espera", t: .5 + i * .7, x: 0, y: 0, v: 15 + fase * 2 + r() * 4, arma: 2 + r() * 2 })), montes: soltos.slice(0, 7).map(([x, y], i) => ({ x, y, tipo: COMIDAS[(i + fase) % 5], n: 4 })) }; };
  const joga = (de, para, tipo, v, dono) => { const d = Math.max(1, longe(de, para)); f.voa.push({ x: de.x, y: de.y - 5, vx: (para.x - de.x) / d * v, vy: (para.y - de.y) / d * v, tipo, dono, t: 0 }); };
  fase = 1; arma();
  while (t < dura) {
    t += DT; f.t += DT; const { c } = f; c.espera -= DT; f.borroes = f.borroes.filter((b) => (b.t += DT) < 2.6);
    if (f.fim || f.tombo) { if (f.fim) f.fim += DT; else f.tombo += DT; if (f.fim > 2.1) { if (fase >= fases) { quadros.push(foto()); break; } fase++; ultimo = 100; arma(); } else if (f.tombo > 1.8) arma(); quadros.push(foto()); continue; }
    // Cozinheiros: saem do buraco, andam atrás do menino e, sujos, voltam para baixo
    f.chefes.forEach((h) => {
      h.t -= DT; if (h.modo === "espera" && h.t < 0) { Object.assign(h, buraco(c), { modo: "sobe", t: .6 }); } else if (h.modo === "sobe" && h.t < 0) { h.modo = "anda"; } else if (h.modo === "sujo" && h.t < 0) { h.modo = "espera"; h.t = 1 + r() * 1.4; }
      if (h.modo !== "anda") return; const d = longe(h, c), perto = modo === "parado" ? 30 : 0; if (d > perto) { let vx = (c.x - h.x) / d, vy = (c.y - h.y) / d; f.chefes.forEach((o) => { const q = longe(h, o); if (o !== h && o.modo === "anda" && q < 17 && q > .1) { vx += (h.x - o.x) / q * .9; vy += (h.y - o.y) / q * .9; } }); h.x = preso(h.x + vx * h.v * DT, 8, L - 8); h.y = preso(h.y + vy * h.v * DT, TETO + 12, CHAO); }
      h.arma -= DT; if (h.arma < 0 && d > 26) { h.arma = 2.4 + r() * 2.6; joga(h, { x: c.x, y: c.y }, COMIDAS[Math.floor(r() * 4)], 62, "chefe"); }
    });
    const ativos = f.chefes.filter((h) => h.modo === "anda" || h.modo === "sobe").sort((a, b) => longe(a, c) - longe(b, c));
    if (modo !== "parado") {
      // O menino pega comida no monte mais perto, joga no cozinheiro mais perto e vai para o sorvete
      const livre = !ativos.some((h) => h.x < c.x + 12 && longe(h, c) < 46), montes = f.montes.filter((m) => m.n > 0 && m.x < c.x + 34), monte = montes.sort((a, b) => longe(a, c) + Math.max(0, a.x - c.x) - longe(b, c) - Math.max(0, b.x - c.x))[0]; let alvo = { x: CONE[0] + 9, y: CONE[1] + 4 }; if (!c.mao && monte && !(livre && c.x < 62)) alvo = { x: monte.x + 6, y: monte.y + 3 };
      const d = Math.max(.1, longe(alvo, c)); let vx = (alvo.x - c.x) / d, vy = (alvo.y - c.y) / d; ativos.forEach((h) => { const q = longe(h, c); if (q < 36) { const k = (36 - q) / 15; vx += (c.x - h.x) / q * k; vy += (c.y - h.y) / q * k; } }); BURACOS.forEach(([x, y]) => { const q = Math.max(.1, Math.hypot(c.x - x, c.y - y)); if (q < 17) { const k = (17 - q) / 6, l = (c.y >= y ? 1 : -1); vx += (c.x - x) / q * k; vy += (c.y - y) / q * k + l * .5; } });
      f.voa.filter((v) => v.dono === "chefe").forEach((v) => { const q = Math.hypot(v.x - c.x, v.y + 5 - c.y); if (q < 30) { const s = Math.sign((c.x - v.x) * v.vy - (c.y - v.y - 5) * v.vx) || 1; vx += s * v.vy / 62 * 1.5; vy -= s * v.vx / 62 * 1.5; } });
      const m = Math.max(.1, Math.hypot(vx, vy)); c.vx = (c.vx ?? 0) * .7 + vx / m * .3; c.vy = (c.vy ?? 0) * .7 + vy / m * .3; c.x = preso(c.x + c.vx * 40 * DT, 10, L - 9); c.y = preso(c.y + c.vy * 40 * DT, TETO + 12, CHAO); if (Math.abs(c.vx) > .25) c.d = Math.sign(c.vx);
      if (!c.mao && monte && longe(c, { x: monte.x + 6, y: monte.y + 3 }) < 8) { c.mao = monte.tipo; if (monte.tipo !== "melancia") monte.n--; c.espera = .22; }
      const h = ativos.find((o) => o.modo === "anda" && o.y > TETO); if (c.mao && h && c.espera < 0 && longe(h, c) < 64 && modo !== "semtiro") { const e = longe(h, c) / 130; joga(c, { x: h.x - Math.sign(h.x - c.x) * h.v * e * .6, y: h.y }, c.mao, 130, "menino"); c.d = Math.sign(h.x - c.x) || -1; c.mao = null; c.espera = .2; c.braco = .2; }
      c.braco = Math.max(0, (c.braco ?? 0) - DT); if (c.x < CONE[0] + 17 && Math.abs(c.y - CONE[1] - 4) < 9) { f.fim = DT; pontos += 500 * fase; c.x = CONE[0] + 14; c.y = CONE[1] + 5; c.d = -1; }
    }
    f.voa = f.voa.filter((v) => {
      v.x += v.vx * DT; v.y += v.vy * DT; v.t += DT; if (v.x < -4 || v.x > L + 4 || v.y < TETO - 4 || v.y > A + 4) return false;
      if (v.dono === "menino") { const h = ativos.find((o) => Math.abs(o.x - v.x) < 7 && Math.abs(o.y - 6 - v.y) < 9); if (h) { h.modo = "sujo"; h.t = 1.5; h.com = v.tipo; pontos += ultimo; h.vale = ultimo; ultimo = Math.min(900, ultimo + 100); acertos++; f.borroes.push({ x: h.x + 2, y: h.y + 3, tipo: v.tipo, t: 0 }); return false; } } else if (Math.abs(c.x - v.x) < 5 && Math.abs(c.y - 6 - v.y) < 7) { c.sujo++; f.borroes.push({ x: c.x, y: c.y + 2, tipo: v.tipo, t: 0 }); if (modo === "normal") batidas++; if (c.sujo > (modo === "parado" ? 3 : 0)) f.tombo = DT; return false; } return true;
    });
    if (modo !== "parado" && ativos.some((h) => h.modo === "anda" && longe(h, c) < 9)) { batidas++; f.tombo = DT; } quadros.push(foto());
  }
  function foto() { const { c } = f; return { fase, pontos, t: f.t, fim: f.fim, tombo: f.tombo, c: [c.x, c.y, c.d, c.mao, c.braco ?? 0, c.sujo, Math.hypot(c.vx ?? 0, c.vy ?? 0) > .2], chefes: f.chefes.filter((h) => h.modo !== "espera").map((h) => [h.x, h.y, h.modo, h.t, h.i, h.com, h.vale, c.x < h.x ? -1 : 1]), voa: f.voa.map((v) => [v.x, v.y, v.tipo]), montes: f.montes.map((m) => [m.x, m.y, m.tipo, m.n]), borroes: f.borroes.map((b) => [b.x, b.y, b.tipo, b.t]) }; }
  return { quadros, pontos, batidas, acertos, fases: fase, inteira: !!f.fim };
}

const MENINO = ["....hhhhhh....", "..hhhhhhhhhh..", ".hhhhhhhhhhhh.", ".hhsshhhhhhhh.", ".sssssshhhhhh.", ".sesssehhsshh.", ".sesssesssss..", ".ssssssssss...", ".smmmssssss...", "..ssssssss....", "...bbbbbb.....", "..bwwwwwbb....", "..bbbbbbbb....", "...bbbbbb.....", "...rrrrrr....."], PERNAS = [["...rr..rr.....", "..kkk.kkk....."], ["...rr.rr......", "....kkk.kk...."]];
const COZINHEIRO = ["...wwwwww...", "..wwwwwwww..", "..wwwwwwww..", "...wwwwww...", "...lwwwwl...", "...ssssss...", "..sessses...", "..sssnsss...", "..kkkkkkk...", "...sssss....", "..wwwcwwww..", ".wwwwwwwwww.", "..wwwlwwww..", "..wwwwwwww..", "..wwwlwwww..", "...cccccc..."], PES = [["...cc..cc...", "..kkk.kkk..."], ["...cc.cc....", "....kkk.kk.."]];
const PRATOS = { banana: ["..yy....", ".yyy....", ".yyyy...", "..yyyyyk", "...yyyy."], tomate: ["..gg...", ".rrgrr.", "rrhrrrr", "rrrrrrr", ".rrrrr."], ervilha: [".gg.gg.", "ghggghg", "ggggggg", ".gg.gg."], torta: [".wwwwww.", "wwrwwrww", "oooooooo", ".oooooo."], melancia: ["rrkrrkrr", "rkrrrrkr", "wrrrrrrw", ".gwwwwg.", "..gggg.."] };
const TINTAS = { y: "#ffd93a", k: "#3a2414", r: "#f0382e", g: "#2fa84a", h: "#ffb0a0", w: "#fff8e8", o: "#e09a3c" }, BORRAO = { banana: "#ffe06a", tomate: "#f0483a", ervilha: "#5ac85a", torta: "#fff6de", melancia: "#ff6a7a" }, PISO = [["#7fd2d8", "#6fc4cc"], ["#c9b0f0", "#b99ee6"], ["#ffc98a", "#f7b973"]], LENCOS = ["#f0382e", "#2f6fe0", "#2fa84a", "#e08a1a"];

registrar("comidas", { tamanho: [L, A], cena: (lapis) => {
  const { g, ret, bola, escrever } = lapis, prontos = new Map(), rodadas = new Map(), MODOS = { normal: [622, {}], parado: [5, { dura: 14, modo: "parado" }], semtiro: [8, { dura: 14, modo: "semtiro" }] };
  const rodada = (m) => { if (!rodadas.has(m)) rodadas.set(m, partida(...MODOS[m]).quadros); return rodadas.get(m); };
  // Cada desenho vira uma imagem pequena na primeira vez. vira: olhando para a direita
  const desenho = (nome, mapa, cores, vira) => { const n = nome + (vira ? "v" : ""); if (!prontos.has(n)) { const q = Object.assign(document.createElement("canvas"), { width: mapa[0].length, height: mapa.length }), d = q.getContext("2d"); mapa.forEach((l, j) => [...l].forEach((ch, i) => { if (cores[ch]) { d.fillStyle = cores[ch]; d.fillRect(vira ? l.length - 1 - i : i, j, 1, 1); } })); prontos.set(n, q); } return prontos.get(n); };
  const por = (q, x, y) => g.drawImage(q, Math.round(x - q.width / 2), Math.round(y - q.height)), prato = (tipo, x, y) => por(desenho(tipo, PRATOS[tipo], TINTAS), x, y);
  const sorvete = (x, y, d) => { const a = Math.round(8 * (1 - d * .5)); if (d > .25) bola("#ffb8d4", x, y + 9, 3 + d * 7, 1 + d * 1.6); g.fillStyle = "#d9913a"; g.beginPath(); g.moveTo(x - 6, y - 4); g.lineTo(x + 6, y - 4); g.lineTo(x, y + 10); g.fill(); ret("#b06f24", x - 4, y - 1, 8, 1); ret("#b06f24", x - 2, y + 3, 5, 1); bola("#ff9ac4", x, y - 6, 8 - d * 2, a * .8); bola("#fff6e6", x, y - 11 + d * 3, 6 - d, a * .66); bola("#e0283a", x, y - 17 + d * 5, 2, 2); };
  return (t, { controle, personagem, placar, defeito }) => {
    const quadros = rodada(!controle ? "parado" : defeito === "semtiro" ? "semtiro" : "normal"), q = quadros[Math.floor(t / DT) % quadros.length], [p1, p2] = PISO[(q.fase - 1) % 3], pe = Math.floor(t * 8) % 2, [cx, cy, d, mao, braco, sujo, anda] = q.c;
    ret(p1, 0, 0, L, A); for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) if ((i + j) % 2) ret(p2, i * 16, 16 + j * 18, 16, 18); q.borroes.forEach(([x, y, tipo, v]) => { const k = Math.min(1, v * 9); bola(BORRAO[tipo], x, y, 7 * k, 3.4 * k); [[-8, 1], [7, 2], [3, -4], [-4, 4]].forEach(([a, b]) => bola(BORRAO[tipo], x + a * k, y + b * k, 1.6, 1.2)); });
    BURACOS.forEach(([x, y]) => { bola("#54636f", x, y, 8.5, 4.2); bola("#14161c", x, y + .6, 7.4, 3.3); }); q.montes.forEach(([x, y, tipo, n]) => { bola("#ffffff", x, y + 1, 8, 3); [[-3, 1], [3, 1], [0, -2], [0, 2]].slice(0, n).sort((a, b) => a[1] - b[1]).forEach(([a, b]) => prato(tipo, x + a, y + b)); });
    const comido = Math.min(1, q.fim / 1.2), atores = [...q.chefes.map((h) => [h[1], () => {
      const [x, y, modo, v, i, com, vale, lado] = h, cores = { w: "#ffffff", l: "#c8d0da", s: "#ffcf9e", e: "#20242c", n: "#f09a6a", k: "#3a2a22", c: LENCOS[i % 4] }; if (modo === "sobe") { const a = Math.round((1 - v / .6) * 17); g.drawImage(desenho("z" + i, COZINHEIRO, cores, lado > 0), 0, 0, 12, a, Math.round(x - 6), Math.round(y - a), 12, a); return; }
      if (modo === "sujo") { const z = desenho("z" + i, COZINHEIRO, cores), cai = Math.min(1, (1.5 - v) * 5); g.save(); g.translate(Math.round(x), Math.round(y - 3)); g.rotate(cai * 1.57); g.drawImage(z, -6, -13); g.restore(); bola(BORRAO[com], x + 7, y - 4, 4, 3); if (v < 1.3 && v > .3) escrever(String(vale), x - 6, y - 17, "#20242c"); return; }
      por(desenho("z" + i + pe, [...COZINHEIRO, ...PES[(pe + i) % 2]], cores, lado > 0), x, y);
    }]), [cy, () => {
      if (!personagem) return; const cores = { h: "#c8761e", s: "#ffcf9e", e: "#20242c", m: q.fim ? "#8a1a24" : "#d0483a", b: "#2f6fe0", w: "#ffffff", r: "#f0382e", k: "#2a2a34" }, m = [...MENINO, ...PERNAS[anda && !q.fim && !q.tombo ? pe : 0]]; if (q.tombo) { const cai = Math.min(1, q.tombo * 5); g.save(); g.translate(Math.round(cx), Math.round(cy - 3)); g.rotate(cai * 1.57); g.drawImage(desenho("mt", m, cores), -7, -13); g.restore(); [0, 1, 2].forEach((i) => ret("#fff23a", cx + 10 + Math.cos(t * 7 + i * 2.1) * 7, cy - 6 + Math.sin(t * 7 + i * 2.1) * 3, 2, 2)); return; }
      por(desenho("m" + (anda && !q.fim ? pe : 0) + (q.fim ? "f" : ""), m, cores, d > 0), cx, cy); if (q.fim && q.fim < 1.3 && pe) ret("#8a1a24", cx - 7, cy - 10, 4, 4); if (mao) prato(mao, cx + d * 7, cy - 4); if (braco > 0) ret("#ffcf9e", cx + (d > 0 ? 4 : -9), cy - 7, 5, 2); if (sujo) [[-3, -14], [3, -10], [-1, -6]].slice(0, sujo).forEach(([a, b], i) => bola(["#fff6de", "#f0483a", "#ffe06a"][i], cx + a, cy + b, 3, 2.2));
    }]]; if (comido < 1) { g.save(); g.beginPath(); g.rect(0, CONE[1] - 24 + comido * 30, 40, 60); g.clip(); sorvete(CONE[0], CONE[1], Math.min(.8, q.t / 22)); g.restore(); }
    atores.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f()); q.voa.forEach(([x, y, tipo]) => prato(tipo, x, y + 2)); if (q.fim > .5) { [0, 1, 2, 3, 4, 5, 6].forEach((i) => ret(["#fff23a", "#ff6ab0", "#ffffff"][i % 3], cx + Math.cos(i * .9 + t * 3) * (12 + q.fim * 5), cy - 10 + Math.sin(i * .9 + t * 3) * (9 + q.fim * 4), 2, 2)); }
    ret("#1b1f3a", 0, 0, L, 14); if (placar) { escrever(String(q.pontos).padStart(6, "0"), 4, 2, "#ffffff", 2); escrever("FASE " + q.fase, 62, 4, "#ffd93a"); for (let i = 0; i < 3; i++) { bola("#ffcf9e", 128 + i * 11, 8, 3.4, 3.4); ret("#c8761e", 124.6 + i * 11, 4, 7, 3); } }
  };
} });
