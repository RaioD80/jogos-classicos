// Lápis de pixels da TV e a aparência de cada defeito. As cenas ficam em cenas.js (TV de tubo), em cenas-largas.js (TV fina)
// e na pasta "cenas", com um arquivo para cada jogo, que só é baixado quando a cena vai aparecer.
import { CENAS, PLACARES, sorte } from "./cenas.js";
import { LARGAS } from "./cenas-largas.js";

// Cenas da pasta "cenas": { tamanho: [largura, altura], cena(lapis), placar?(lapis, t) }. Cada arquivo se registra aqui ao ser aberto.
const AVULSAS = new Map();
export const registrar = (nome, dados) => AVULSAS.set(nome, dados);
/** Diz se a cena já pode ser desenhada. Se não puder, carregar(nome) baixa o arquivo dela. */
export const pronta = (nome) => nome in CENAS || nome in LARGAS || AVULSAS.has(nome);
export const carregar = (nome) => (pronta(nome) ? Promise.resolve() : import(`./cenas/${nome}.js`));

// Pontos da imagem: quase quadrada na TV de tubo e, de 2005 em diante, larga e com mais detalhe. Os portáteis têm a medida da tela deles.
export const tamanhoDa = (nomeCena) => AVULSAS.get(nomeCena)?.tamanho ?? (nomeCena in LARGAS ? [240, 135] : [160, 120]);
/** O segundo do jogo que aparece nas figuras, onde a tela fica parada. */
export const instanteDa = (nomeCena) => AVULSAS.get(nomeCena)?.instante ?? 2;
const CORES = { y: "#f3d03e", k: "#161616", r: "#c8402f", w: "#fffdf0", s: "#dcd4bd", b: "#7a4a1c" };

// Letras de 3 x 5 pixels: cada algarismo é uma linha, de 0 (vazia) a 7 (cheia).
const LETRAS = {
  A: "25755", B: "65656", C: "34443", D: "65556", E: "74647", F: "74644", G: "34553", H: "55755", I: "72227", J: "11152", K: "55655", L: "44447", M: "57755",
  N: "65555", O: "25552", P: "65644", Q: "25563", R: "65655", S: "34216", T: "72222", U: "55557", V: "55552", W: "55775", X: "55255", Y: "55222", Z: "71247",
  0: "75557", 1: "26227", 2: "71747", 3: "71717", 4: "55711", 5: "74717", 6: "74757", 7: "71122", 8: "75757", 9: "75717", ":": "02020", "/": "11244", "-": "00700", $: "36236",
};

// Acentos: uma linha de pontos acima da letra. O til ocupa dois pontos.
const ACENTOS = { "\u0300": 4, "\u0301": 1, "\u0302": 2, "\u0303": 6 }, CEDILHA = "\u0327";

function criarLapis(g) {
  const ret = (cor, a, b, w, h) => { g.fillStyle = cor; g.fillRect(Math.round(a), Math.round(b), w, h); };
  const poli = (cor, ...p) => { g.fillStyle = cor; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const bola = (cor, a, b, rx, ry) => { g.fillStyle = cor; g.beginPath(); g.ellipse(Math.round(a), b, rx, ry, 0, 0, 7); g.fill(); };
  const figura = (linhas, a, b, w, h = 2) => linhas.forEach((l, j) => [...l].forEach((ch, i) => {
    if (CORES[ch]) ret(CORES[ch], a + i * w, b + j * h, w, h);
  }));
  const escrever = (texto, a, b, cor, n = 1) => [...texto].forEach((ch, i) => {
    const [letra, acento] = ch.normalize("NFD"), linha = (pontos, j) => [4, 2, 1].forEach((bit, k) => { if (pontos & bit) ret(cor, a + (i * 4 + k) * n, b + j * n, n, n); });
    [...(LETRAS[letra] ?? "")].forEach(linha);
    if (acento) linha(acento === CEDILHA ? 2 : ACENTOS[acento], acento === CEDILHA ? 5 : -2);
  });
  // Letra clara com a sombra escura dos placares.
  const contorno = (texto, a, b, cor, n = 1) => { [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]].forEach(([x, y]) => escrever(texto, a + x, b + y, "#14101a", n)); escrever(texto, a, b, cor, n); };
  const misturar = (c1, c2, v) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c1.slice(i, i + 2), 16) * (1 - v) + parseInt(c2.slice(i, i + 2), 16) * v).toString(16).padStart(2, "0")).join("");
  const palmeira = (a, b, h, tronco = "#8a4a1c", folha = "#23803a", luz = "#6cc84e") => {
    for (let i = 0; i < h; i += 2) ret(tronco, a + Math.sin(i / h * 2) * 4, b - i - 2, 3, 2);
    const x = a + 5, y = b - h;
    g.lineWidth = 3; g.lineCap = "round";
    [[-15, 5], [-12, -5], [0, -10], [12, -5], [15, 5]].forEach(([c, d], i) => { g.strokeStyle = i % 2 ? luz : folha; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + c * .5, y + d - 7, x + c, y + d); g.stroke(); });
  };
  return { g, ret, poli, bola, figura, escrever, contorno, misturar, palmeira };
}

// Texto por cima da imagem, como o número do canal.
export const escreverNa = (g, texto, x, y, cor, n) => criarLapis(g).contorno(texto, x, y, cor, n);

/** Devolve uma função que calcula a cor média de uma imagem. É a cor da luz que a TV joga no quarto. */
export function criarMedia() {
  const miudo = Object.assign(document.createElement("canvas"), { width: 8, height: 6 }), g = miudo.getContext("2d", { willReadFrequently: true });
  return (imagem) => {
    g.drawImage(imagem, 0, 0, 8, 6);
    const soma = [0, 0, 0];
    g.getImageData(0, 0, 8, 6).data.forEach((valor, i) => { if (i % 4 < 3) soma[i % 4] += valor; });
    return soma.map((s) => s / 48);
  };
}

// placar: falso para desenhar só a cena, como nas etiquetas dos cartuchos.
export function criarTela(canvas, nomeCena = "rio", placar = true) {
  const [L, A] = tamanhoDa(nomeCena), larga = L > 200 || AVULSAS.get(nomeCena)?.fina;
  canvas.width = L; canvas.height = A;
  const g = canvas.getContext("2d", { willReadFrequently: true }), lapis = criarLapis(g), { ret } = lapis;
  const avulsa = AVULSAS.get(nomeCena), cena = (avulsa?.cena ?? LARGAS[nomeCena] ?? CENAS[nomeCena])(lapis), placarDaCena = avulsa ? avulsa.placar : PLACARES[nomeCena]; let folha; // folha: cópia da imagem, para os efeitos que mudam linhas de lugar

  // Os efeitos mudam devagar de propósito, para não piscar.
  // ligando: 0 é a TV apagada e 1, a imagem inteira. No meio, a TV fina clareia e a de tubo abre um risco branco.
  return function desenhar(t, defeito, aviso, ligando = 1) {
    pintar(t, defeito, aviso);
    if (ligando >= 1) return;
    if (larga) { g.globalAlpha = 1 - ligando * ligando; ret("#050508", 0, 0, L, A); g.globalAlpha = 1; return; }
    const largo = Math.min(1, ligando / .3) * L, abre = Math.max(0, (ligando - .3) / .7), alto = Math.max(ligando ? 2 : 0, abre * abre * A);
    ret("#050508", 0, 0, L, (A - alto) / 2); ret("#050508", 0, (A + alto) / 2, L, A);
    if (largo < L) { ret("#050508", 0, 0, (L - largo) / 2, A); ret("#050508", (L + largo) / 2, 0, L, A); }
    g.globalAlpha = 1 - abre; ret("#ffffff", (L - largo) / 2, (A - alto) / 2, largo, alto); g.globalAlpha = 1;
  };

  function pintar(t, defeito, aviso) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (defeito === "chuvisco") { chuvisco(g, L, A, t); return; }
    if (defeito === "apagado") { ret("#08090c", 0, 0, L, A); return; }
    // Tubo sem a força que espalha a imagem na altura: sobra um risco branco no meio.
    if (defeito === "risca") { ret("#050508", 0, 0, L, A); const y = Math.round(A / 2 + Math.sin(t * 1.3)); [[.1, 11], [.24, 6], [1, 2]].forEach(([forca, h]) => { g.globalAlpha = forca; ret("#eef5ff", 0, y - h / 2, L, h); }); g.globalAlpha = 1; return; }
    if (defeito === "blocos") {
      const passo = Math.floor(t / 1.5);
      ret("#111318", 0, 0, L, A);
      const n = Math.ceil(L / 16);
      for (let i = 0; i < n * Math.ceil(A / 8); i++) {
        const v = sorte(i + passo * 3);
        if (v > .45) ret(["#c8402f", "#2c4fc9", "#8b8f98", "#f3d03e", "#2f7d32"][i % 5], (i % n) * 16, Math.floor(i / n) * 8, v > .75 ? 16 : 8, v > .6 ? 8 : 4);
      }
      return;
    }
    // A TV fina avisa quando não chega imagem. A caixa anda devagar pela tela.
    if (defeito === "semsinal") {
      const vai = (v, n) => { const r = v % (n * 2); return r < n ? r : n * 2 - r; }, x = vai(t * 7, L - 96), y = vai(t * 4, A - 30);
      ret("#0a0c12", 0, 0, L, A); ret("#4a5270", x, y, 96, 30); ret("#1a2038", x + 1, y + 1, 94, 28); lapis.escrever("SEM SINAL", x + 13, y + 10, "#e8ecff", 2);
      return;
    }
    // O Game Boy sem ler o cartucho: a faixa preta desce no lugar do nome e para no meio da tela.
    if (defeito === "faixa") { ret(avulsa?.vazia ?? "#c3cc55", 0, 0, L, A); ret(avulsa?.cheia ?? "#1d3a1e", L * .3, Math.min(A * .46, (t % 7) * A * .2 - 10), L * .4, 11); return; }
    if (defeito === "azul") { ret("#1f43d6", 0, 0, L, A); return; }
    if (defeito === "aviso") {
      ret("#101430", 0, 0, L, A); ret("#2a3270", 0, 0, L, 1); ret("#2a3270", 0, A - 1, L, 1);
      aviso.forEach((linha, i) => lapis.escrever(linha, Math.round((L - linha.length * 8 + 2) / 2), Math.round(A * (A > L ? .75 : .5) - aviso.length * 8 + i * 16 + 3), "#e8ecff", 2));
      return;
    }
    // O vídeo que engasga para e depois salta um pedaço.
    const instante = defeito === "parado" ? 3 : defeito === "pulando" ? Math.floor(t / 1.2) * 1.9 : t;
    cena(instante, { controle: defeito !== "controle", personagem: defeito !== "riscado", placar, defeito });
    if (placar) placarDaCena?.(lapis, instante);
    if (defeito === "pulando") for (let i = 0; i < 9; i++) { const v = i + Math.floor(t / 1.2) * 11; g.drawImage(canvas, sorte(v) * (L - 40), sorte(v + 5) * (A - 30), 32, 8, Math.floor(sorte(v + 2) * L / 20) * 16, Math.floor(sorte(v + 3) * (A / 8 - 2)) * 8, 32, 8); }
    if (defeito === "piscando") { g.globalAlpha = .5 + Math.sin(t * 3.2) * .5; ret("#6f7278", 0, 0, L, A); g.globalAlpha = 1; }
    if (defeito === "riscado") {
      for (let x = 0; x < L; x += 8) if (sorte(x) > .45) ret(["#1a1838", "#e0503c", "#1a1838", "#3fb54a"][(x / 8) % 4], x, 0, 3, A);
      for (let i = 0; i < 16; i++) ret("#1a1838", Math.floor(sorte(i + 3) * L / 8) * 8, Math.floor(sorte(i + 60) * A / 8) * 8, 16, 8);
    }
    // Pontinhos coloridos espalhados: chip de vídeo cansado ou mau contato no cabo.
    // Sincronismo horizontal perdido: cada linha começa em um lugar, e a imagem vira faixas inclinadas
    if (defeito === "torto") { folha ??= document.createElement("canvas"); folha.width = L; folha.height = A; folha.getContext("2d").drawImage(canvas, 0, 0); for (let y = 0; y < A; y += 2) { const d = Math.round((((y * (1.5 + Math.sin(t * .7) * .5) + t * 38) % L) + L) % L); [d, d - L].forEach((x) => g.drawImage(folha, 0, y, L, 2, x, y, L, 2)); ret("#050508", d - 5, y, 11, 2); } }
    if (defeito === "pontos") for (let i = 0; i < 190; i++) { const v = i + Math.floor(t * 1.5 + i / 190) * 7; ret(["#ffffff", "#ff4fd8", "#4fff7a", "#4fd8ff", "#ffffff"][i % 5], Math.floor(sorte(v) * L / 3) * 3, Math.floor(sorte(v + 91) * A / 3) * 3, i % 6 ? 2 : 6, 2); }
    // A alavanca gasta anda sozinha: a imagem gira e o desenho do canto mostra o empurrão.
    if (defeito === "mortos") for (let i = 0; i < 17; i++) ret(["#000000", "#ffffff", "#000000", "#ff2a2a", "#2aff4a", "#000000", "#3a6bff"][i % 7], Math.floor(sorte(i * 5 + 3) * (L - 8)) + 4, Math.floor(sorte(i * 7 + 40) * (A - 8)) + 4, 3, 3);
    if (defeito === "entrelinhas") { const d = Math.round(Math.sin(t * 2) * 2); for (let y = 0; y < A; y += 2) { g.drawImage(canvas, 0, y, L, 1, d, y, L, 1); g.globalAlpha = .34; ret("#000000", 0, y, L, 1); g.globalAlpha = 1; } }
    if (defeito === "menor") { g.drawImage(canvas, 0, 0, L, A, L * .17, A * .17, L * .66, A * .66); [[0, 0, L, A * .17], [0, A * .83, L, A * .17], [0, 0, L * .17, A], [L * .83, 0, L * .17, A]].forEach(([x, y, w, h]) => ret("#000000", x, y, w + 1, h + 1)); }
    if (defeito === "puxando") {
      const d = Math.floor(t * 16) % L; g.drawImage(canvas, 0, 0, L, A, -d, 0, L, A); g.drawImage(canvas, 0, 0, d, A, L - d, 0, d, A);
      const x = 28, y = A - 28; lapis.bola("#14101a", x, y, 19, 19); lapis.bola("#e8ecff", x, y, 17, 17); lapis.bola("#2a3050", x, y, 15, 15); lapis.bola("#ff5a48", x - 7 + Math.sin(t * 5) * 1.5, y, 7, 7); lapis.poli("#ff5a48", 56, y - 3, 66, y - 3, 66, y - 7, 74, y, 66, y + 7, 66, y + 3, 56, y + 3);
    }
    if (defeito === "mudo") {
      ret("#1a1838", 6, 6, 26, 20); ret("#fffdf0", 9, 13, 4, 6); [0, 1, 2, 3].forEach((i) => ret("#fffdf0", 13 + i, 12 - i, 1, 8 + i * 2));
      for (let i = 0; i < 7; i++) { ret("#ff5a48", 20 + i, 12 + i, 2, 2); ret("#ff5a48", 26 - i, 12 + i, 2, 2); }
    }
    if (defeito === "cores") {
      g.globalCompositeOperation = "saturation"; ret("#808080", 0, 0, L, A);
      g.globalCompositeOperation = "source-over";
    }
    // Tubo de TV magnetizado: manchas de cor nos cantos, sempre no mesmo lugar.
    if (defeito === "manchado") { g.globalAlpha = .34; [["#19d13a", 0, 0, .5, .56], ["#e01fc4", 1, .06, .42, .6], ["#2f5cff", .02, 1, .44, .5], ["#ff8a1a", 1, 1, .5, .46]].forEach(([cor, x, y, rx, ry]) => [1, .72, .46].forEach((r) => lapis.bola(cor, x * L, y * A, rx * L * r, ry * A * r))); g.globalAlpha = 1; }
    // Película da tela de cristal estragada pelos anos: a mancha escura avança das beiradas para o meio.
    if (defeito === "pelicula") { [[.22, 1.16], [.34, 1], [.6, .78]].forEach(([a, r]) => { g.globalAlpha = a; [[0, .04, .26, .34], [.02, .98, .38, .28], [1, 1.02, .44, .4], [1.02, .2, .17, .26], [.5, 1.1, .3, .16]].forEach(([x, y, rx, ry]) => lapis.bola("#1a120c", x * L, y * A, rx * L * r, ry * A * r)); }); g.globalAlpha = 1; }
    // Tela de cristal com a fita solta: colunas inteiras ficam em branco, sempre nos mesmos lugares.
    if (defeito === "grades") for (let x = 0, p = L / 30; x < L; x += p) { g.globalAlpha = .26; ret("#0a0c14", x, 0, Math.max(1, p * .3), A); g.globalAlpha = .16; ret("#ffffff", x + p * .5, 0, Math.max(1, p * .3), A); g.globalAlpha = 1; }
    if (defeito === "linhas") [[.07, 2], [.115, 1], [.21, 3], [.37, 1], [.4, 2], [.55, 1], [.665, 4], [.71, 1], [.83, 2], [.9, 1]].forEach(([x, w]) => ret(avulsa?.vazia ?? "#dfe4ec", x * L, 0, Math.max(1, w * L / 160), A));
    // Tela de portátil com a imagem fraca: quase tudo escuro e sem contraste.
    if (defeito === "fraco") { g.globalAlpha = .8; ret("#23262c", 0, 0, L, A); g.globalAlpha = 1; }
    // Tela com a luz sempre acesa por trás: o preto vira cinza e as cores perdem a força.
    if (defeito === "lavado") { g.globalCompositeOperation = "saturation"; g.globalAlpha = .45; ret("#808080", 0, 0, L, A); g.globalCompositeOperation = "source-over"; g.globalAlpha = .4; ret("#a9b2c4", 0, 0, L, A); g.globalAlpha = 1; }
    // Portátil de duas telas com a fita da tampa rompida: a tela de cima apaga e a de baixo continua.
    if (defeito === "metade") ret("#08090c", 0, 0, L, A / 2);
    // O 3D sem óculos visto fora do lugar certo: as duas imagens aparecem separadas na tela de cima.
    if (defeito === "dobrado") { const h = A > L ? A / 2 : A, d = 6 + Math.sin(t * 1.4) * 2; g.globalAlpha = .5; g.drawImage(canvas, 0, 0, L, h, d, 0, L, h); g.globalAlpha = .16; ret("#ff3b2a", 0, 0, L, h); g.globalAlpha = 1; }
    // Tela de toque fora do lugar: a caneta encosta na cruz e o ponto aparece longe dela.
    if (defeito === "toque") {
      const y0 = A > L ? A / 2 : 0, h = A - y0, w = A > L * 1.3 ? L : L * .8, x0 = (L - w) / 2, n = Math.floor(t / 2.6) % 3, v = (t % 2.6) / 2.6, [cx, cy] = [[.2, .26], [.8, .4], [.42, .8]][n].map((q, i) => Math.round(i ? y0 + q * h : x0 + q * w));
      ret("#f4f6fb", x0, y0, w, h); lapis.escrever("TOQUE NA CRUZ", Math.round(L / 2 - 51), y0 + Math.round(h * .53), "#4a5270", 2); ret("#1a2038", cx - 8, cy, 17, 1); ret("#1a2038", cx, cy - 8, 1, 17);
      if (v > .3) { const px = cx + 24 * (n === 1 ? -1 : 1), py = cy + (n === 2 ? -13 : 15), r = 4 + Math.sin(t * 6); lapis.bola("#ff5a4855", px, py, r + 5, r + 5); lapis.bola("#ff3b2a", px, py, 4, 4); }
    }
    // Ligação de antena ruim: a imagem aparece repetida ao lado e cheia de chuvisco.
    if (defeito === "borrado") { g.globalAlpha = .36; g.drawImage(canvas, 0, 0, L, A, 6, 0, L, A); g.drawImage(canvas, 0, 0, L, A, -2, 0, L, A); g.globalAlpha = 1; chuvisco(g, L, A, t, .34); }
    // Energia suja: faixas escuras sobem devagar e a imagem ondula.
    if (defeito === "zumbido") {
      for (let y = 0; y < A; y += 2) g.drawImage(canvas, 0, y, L, 2, Math.round(Math.sin(y / A * 6.28 + t * 2.4) * 4), y, L, 2);
      g.globalAlpha = .17; [0, .5].forEach((d) => { const y = (1.05 - ((t * .2 + d) % 1) * 1.4) * A; for (let i = 0; i < 6; i++) ret("#000000", 0, y + i * 2, L, A * .3 - i * 4); }); g.globalAlpha = 1;
    }
    if (defeito === "tremendo") {
      for (let y = 0; y < A; y += 4) g.drawImage(canvas, 0, y, L, 4, Math.round(Math.sin(y * .13 + t * 3) * 7), y, L, 4);
      const barra = (t * 22) % (A + 30) - 30;
      g.globalAlpha = .45; ret("#000", 0, barra, L, 26); g.globalAlpha = 1;
      for (let i = 0; i < 90; i++) ret("#ffffff66", sorte(i + Math.floor(t * 6)) * L, sorte(i * 7 + Math.floor(t * 6)) * A, 2, 1);
    }
  }
}

// Chuvisco da TV antiga: pontos cinza sorteados em uma folha pequena, que depois é esticada.
let folha = null;
function chuvisco(g, L, A, t, forca = 1) {
  if (!folha) { folha = document.createElement("canvas"); folha.width = 160; folha.height = 120; }
  const h = folha.getContext("2d"), d = h.createImageData(160, 120); let s = Math.floor(t * 18) * 7919 + 17;
  for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; d.data[i] = d.data[i + 1] = d.data[i + 2] = (s >> 7) & 255; d.data[i + 3] = 255; }
  h.putImageData(d, 0, 0); g.globalAlpha = forca; g.drawImage(folha, 0, 0, L, A); g.globalAlpha = 1;
}

// Um instante da cena em tamanho grande, para etiquetas de cartucho e discos do modelo 3D.
export function pintarCena(g, w, h, nomeCena, t, placar = false) {
  const c = document.createElement("canvas"), [L, A] = tamanhoDa(nomeCena);
  criarTela(c, nomeCena, placar)(t);
  const e = Math.max(w / L, h / A);
  g.imageSmoothingEnabled = false;
  g.drawImage(c, (w - L * e) / 2, (h - A * e) / 2, L * e, A * e);
}
