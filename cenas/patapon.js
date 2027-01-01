// Patapon: o exército de um olho só marcha no ritmo do tambor. Pata, pata, pata, pon!
import { registrar } from "../tela.js";

const L = 240, A = 135, CHAO = 108, TEMPO = .5, CICLO = 4, ANDA = 72, P = "#1a1226"; // TEMPO: uma batida. CICLO: quatro batidas do tambor e quatro do exército
const PATA = "#ff5f4a", PON = "#38b6e8", FALAS = [["PATA", "PATA", "PATA", "PON"], ["PATA", "PATA", "PATA", "PON"], ["PON", "PON", "PATA", "PON"]];

function cena({ g, ret, poli, bola, escrever, contorno }) {
  const linha = (cor, x0, y0, x1, y1, w) => { g.strokeStyle = cor; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const broto = (x, a, t) => { const v = Math.sin(t * 1.6 + x) * 2; g.strokeStyle = P; g.lineWidth = 2; g.beginPath(); g.moveTo(x, CHAO + 1); g.quadraticCurveTo(x - 2, CHAO - a * .6, x + 3 + v, CHAO - a); g.arc(x + 6 + v, CHAO - a + 1, 3.4, Math.PI, Math.PI * 2.7); g.stroke(); };
  const morro = (s, base, a, larg, cor) => { g.fillStyle = cor; g.beginPath(); g.moveTo(0, A); for (let x = 0; x <= L; x += 4) g.lineTo(x, base - Math.sin((x + s) / larg) * a - Math.sin((x + s) / larg * 2.3 + 1) * a * .4); g.lineTo(L, A); g.fill(); };
  /** Um guerreiro. passo: vai e volta com a marcha. salto: quanto está no ar. mira: 1 quando atira. */
  const guerreiro = (x, y, tipo, passo, salto, mira, i) => {
    const cy = y - 13 - salto, q = passo * 3; linha(P, x - 2, cy + 5, x - 3 - q, y - 1 - Math.max(0, -passo) * 2, 1.8); linha(P, x + 2, cy + 5, x + 3 + q, y - 1 - Math.max(0, passo) * 2, 1.8); ret(P, x - 5 - q, y - 2 - Math.max(0, -passo) * 2, 4, 2); ret(P, x + 2 + q, y - 2 - Math.max(0, passo) * 2, 4, 2);
    if (tipo === "capitao") { linha(P, x + 7, cy + 7, x + 7, cy - 34, 2); const v = Math.sin(i * 2 + passo) * 2; poli("#ffd23a", x + 8, cy - 34, x + 30, cy - 31 + v, x + 25, cy - 25 + v * .6, x + 30, cy - 18 + v, x + 8, cy - 18); bola("#e8402e", x + 16, cy - 26 + v * .4, 4.4, 4.4); bola("#ffffff", x + 16, cy - 26 + v * .4, 2.4, 2.4); bola(P, x + 17, cy - 26 + v * .4, 1.2, 1.2); }
    if (tipo === "lanca") { const a = mira ? -.5 : -1.15; if (!mira || mira < .45) linha(P, x + 4 - Math.cos(a) * 8, cy - 1 - Math.sin(a) * 8, x + 4 + Math.cos(a) * 17, cy - 1 + Math.sin(a) * 17, 1.6); linha(P, x + 2, cy, x + 7, cy - 3, 2); }
    if (tipo === "escudo") { bola("#7a4a2a", x + 8, cy + 1, 4.4, 7.4); bola("#c9843e", x + 8, cy + 1, 2.8, 5.4); linha("#7a4a2a", x + 8, cy - 4, x + 8, cy + 6, 1); const a = mira ? .3 : -1.3; linha(P, x - 3, cy, x - 3 + Math.cos(a) * 11, cy + Math.sin(a) * 11, 1.8); poli("#9fb0c4", x - 3 + Math.cos(a) * 9, cy - 3 + Math.sin(a) * 9, x + 2 + Math.cos(a) * 11, cy - 2 + Math.sin(a) * 11, x + 1 + Math.cos(a) * 11, cy + 4 + Math.sin(a) * 11); }
    if (tipo === "arco") { g.strokeStyle = P; g.lineWidth = 1.8; g.beginPath(); g.arc(x + 4, cy - 1, 9, -1.3, 1.3); g.stroke(); linha("#ffffff", x + 6.4, cy - 9.6, x + (mira ? 2 : 6.4), cy - 1, .7); linha("#ffffff", x + (mira ? 2 : 6.4), cy - 1, x + 6.4, cy + 7.6, .7); }
    bola(P, x, cy, 7.4, 7.6); poli(P, x - 5, cy - 5, x - 8, cy - 12, x - 1, cy - 7); if (tipo !== "capitao") poli(P, x + 1, cy - 7, x + 3, cy - 13, x + 5, cy - 5); bola("#ffffff", x + 1.6, cy - .4, 4.9, 5.1); bola(P, x + 3, cy - .2, 2.5, 2.7); ret("#ffffff", x + 3, cy - 2, 1, 1);
  };
  /** Torre de madeira do inimigo. k: de 0 (inteira) a 1 (no chão). */
  const torre = (x, k, treme) => {
    const q = k * k, dx = treme ? Math.sin(treme * 60) * 2 : 0; g.save(); g.translate(x + dx, CHAO); g.rotate(q * 1.25); g.scale(.84, .84 * (1 - q * .25)); ret(P, -17, -58, 5, 58); ret(P, 12, -58, 5, 58); ret(P, -20, -62, 40, 6); ret(P, -20, -34, 40, 4); linha(P, -15, -32, 15, -2, 3); linha(P, 15, -32, -15, -2, 3); linha(P, -15, -56, 15, -36, 2.4); poli(P, -25, -62, 0, -86, 25, -62); ret("#e8402e", -1, -100, 2, 15); poli("#e8402e", 1, -100, 15, -95, 1, -90);
    bola(P, 0, -66, 9, 8); bola("#ffe24a", -3.4, -67, 2.6, 2.8); bola("#ffe24a", 3.4, -67, 2.6, 2.8); bola("#e8402e", -3.8, -67, 1.2, 1.4); bola("#e8402e", 3, -67, 1.2, 1.4); g.restore();
  };
  const TROPA = [["capitao", 104], ["escudo", 81], ["lanca", 58], ["lanca", 36], ["arco", 14]];
  return (t, { controle, personagem, placar }) => {
    const n = controle ? Math.floor(t / CICLO) : 0, f = controle ? t % CICLO : 0, b = Math.floor(f / TEMPO), u = (f / TEMPO) % 1, ataque = controle && n % 3 === 2, resposta = controle && b > 3, marchas = Math.floor(n / 3) * 2 + Math.min(2, n % 3), v = resposta && !ataque ? (f - 2) / 2 : 0, s = (marchas + v) * ANDA, pulso = controle ? Math.max(0, 1 - u * 2.4) : 0;
    ["#1f9fb4", "#3bb6b8", "#6acbb2", "#a6dca6", "#e2e79a", "#ffd98a", "#ffbd78"].forEach((c, i) => ret(c, 0, i * 16, L, 17)); [[34, "#ffffff22"], [28, "#ffffff38"], [22, "#fff6cf"]].forEach(([r, c]) => bola(c, 172, 44, r + pulso * 2, r + pulso * 2)); [[20, 20, 1], [96, 13, .7], [210, 24, .8]].forEach(([x, y, e]) => { const q = ((x - s * .06) % 280 + 280) % 280 - 20; bola("#ffffffa8", q, y, 15 * e, 4 * e); bola("#ffffffa8", q + 9 * e, y - 3 * e, 9 * e, 4 * e); });
    morro(s * .2 + 40, 92, 13, 46, "#4d9c94"); morro(s * .4, 101, 9, 34, "#2f6b74"); for (let i = Math.floor(s * .4 / 90) - 1; i < s * .4 / 90 + 4; i++) { const x = i * 90 - s * .4 + 30; ret("#2f6b74", x, 74, 3, 30); bola("#2f6b74", x + 1.5, 70, 11, 9); bola("#2f6b74", x - 7, 77, 7, 5); bola("#2f6b74", x + 10, 76, 7, 5); }
    ret(P, 0, CHAO, L, A - CHAO); ret("#3a2a4c", 0, CHAO, L, 1); for (let i = Math.floor(s / 37) - 1; i < s / 37 + 8; i++) broto(i * 37 - s + 12, 9 + ((i * 7) % 5 + 5) % 5 * 2.4, t); for (let i = Math.floor(s / 58) - 1; i < s / 58 + 6; i++) { const x = i * 58 - s; bola("#2c1f3a", x, 122, 9, 3); bola("#2c1f3a", x + 27, 129, 6, 2); }
    for (let i = Math.max(0, Math.floor(n / 3) - 1); i <= Math.floor(n / 3) + 1; i++) { const x = (i + 1) * 2 * ANDA + 196 - s, agora = i === Math.floor(n / 3) && ataque; if (x > -60 && x < L + 40) torre(x, i < Math.floor(n / 3) ? 1 : agora && f > 3.3 ? Math.min(1, (f - 3.3) / .6) : 0, agora && f > 2.5 && f < 3.3 ? f : 0); }
    if (personagem) TROPA.forEach(([tipo, x], i) => { const m = resposta && !ataque ? Math.sin((f - 2) * Math.PI * 4 + i * .4) : 0, pula = resposta ? Math.abs(Math.sin((f - 2) / TEMPO * Math.PI)) * (ataque ? 7 : 3) : pulso * 1.6, mira = ataque && resposta && tipo !== "capitao" ? Math.min(1, ((f - 2 + i * .05) % 1) + .01) : 0; guerreiro(x, CHAO, tipo, m, controle ? pula : 0, mira, t * 3 + i); });
    if (ataque && resposta && personagem) TROPA.forEach(([tipo, x], i) => { if (tipo !== "lanca" && tipo !== "arco") return; const w = ((f - 2 + i * .05) % 1 - .4) / .6; if (w < 0 || w > 1) return; const x1 = 196, px = x + 10 + (x1 - x - 14) * w, py = CHAO - 20 - Math.sin(w * Math.PI) * 44 - w * 14, a = Math.atan2(-Math.cos(w * Math.PI) * 44 * Math.PI - 14, x1 - x); linha(tipo === "arco" ? "#ffffff" : P, px - Math.cos(a) * 9, py - Math.sin(a) * 9, px + Math.cos(a) * 9, py + Math.sin(a) * 9, 1.6); });
    if (ataque && f > 2.5 && f < 3.5) contorno(String(24 + b * 7), 190, 34 - (f % .5) * 16, "#ffe24a", 2);
    // As palavras do tambor: grandes quando o jogador bate, pequenas quando a tropa responde
    if (controle && b < 4) { const w = FALAS[n % 3][b], cor = w === "PON" ? PON : PATA, x = w === "PON" ? 172 : b % 2 ? 26 : 40, y = w === "PON" ? 62 : 44 + (b % 3) * 6, r = 24 + pulso * 5; g.globalAlpha = Math.min(1, (1 - u) * 3); bola("#ffffff", x + (w === "PON" ? 12 : 16), y + 5, r, r * .62); bola(cor, x + (w === "PON" ? 12 : 16), y + 5, r - 3, r * .62 - 3); escrever(w, x, y, "#ffffff", 2); g.globalAlpha = 1; }
    if (resposta) { const w = FALAS[n % 3][b - 4], cor = w === "PON" ? "#a6e6ff" : "#ffd0c4"; [0, 2, 4].forEach((i) => contorno(w, TROPA[i][1] - 8, CHAO - 42 - (i % 4) * 4 - u * 5, cor, 1)); }
    if (controle) { g.globalAlpha = .25 + pulso * .75; const c = b < 4 ? "#ffffff" : "#ffd23a"; ret(c, 2, 2, L - 4, 2); ret(c, 2, A - 4, L - 4, 2); ret(c, 2, 2, 2, A - 4); ret(c, L - 4, 2, 2, A - 4); g.globalAlpha = 1; }
    if (placar) { const x0 = 88; ret("#ffffff30", x0, 126, 64, 1); [0, 1, 2, 3].forEach((i) => { const on = controle && (b % 4) >= i, cor = FALAS[n % 3][i] === "PON" ? PON : PATA; bola(on ? cor : "#4a3a5e", x0 + 8 + i * 16, 120, 5, 5); bola(on ? "#ffffff" : "#6a5a80", x0 + 8 + i * 16, 120, 2, 2); }); contorno(controle && n > 1 ? "FEBRE" : "COMBO " + (n + 1), 10, 10, controle && n > 1 && t % .5 < .25 ? "#ffe24a" : "#ffffff", 2); contorno("MISSÃO 7", 176, 10, "#ffffff", 1); }
  };
}

registrar("patapon", { tamanho: [L, A], fina: true, cena });
