// Cena do topo da página: escrivaninha à noite, com Super Nintendo, abajur e TV de tubo.
// A tela da TV fica vazada: por trás dela passa a animação dos jogos (tv.js).
import { T, maquete, pixelar, foto, reduzir, textura, BAYER } from "./base.js";
import { console3d, controle } from "./cartoes.js";
import { mobilia, tabuas, pintura, cidade, cartazRobo } from "../comodos.js";

const W = 1280, H = 320, P = 11, DIREITA = 27, BAIXO = -5.6; // tamanho em pixels, pixels por unidade e cantos da vista

export async function topo() {
  const { cena, objeto, k: kit } = maquete({
    sol: ["#8f7cff", .5, [-22, 30, 26]], ceu: ["#6f62f0", "#4a2048", .8], contra: ["#ff86c0", .7, [-26, 14, -16]], sombra: 5,
    pontos: [["#ff9340", 210, -4.6, 8.4, -5, 26], ["#ff9c4c", 160, 4, 9, 15, 34]],
    reflexo: { parede: "#4a3f9c", mesa: "#8a4a2c", teto: "#ffd9a8", lado: "#ffc07a", outro: "#8a7bff", forca: .22 },
  });
  const k = mobilia(kit), { plastico, liso, luz } = k, chao = (x = 0, y = 0, z = 0, giro = 0, traco = 1) => objeto(x, y, z, { giro, traco });

  // Parede, janela, cartaz e mesa
  const papel = pintura("#2c2680"); papel.repeat.set(12, 4);
  const parede = kit.por(chao(0, 0, 0, 0, 0), new T.PlaneGeometry(260, 80), k.mapa(papel, .95), -20, 26, -18); parede.castShadow = false;
  k.janela(chao(-23, 5, -17.8), 17, 12.6, 0, 0, 0, cidade({ ceu: ["#1a1466", "#4a2a9c", "#a83fae", "#f2659a", "#ffa07a"], predios: ["#5a2a80", "#1c1550"], janelas: "#ffc95c", estrelas: 40 }), { cor: "#4b2c70", forca: .95 });
  k.quadro(chao(-.75, 10.9, -17.8), 5.8, 7.4, cartazRobo("#8d6cb4", "#33216a", "#b68fd8"), 0, 0, 0, { giro: .03 });
  const mesa = chao(); k.bloco(mesa, 260, 1.15, 30, k.mapa(tabuas({ cores: ["#8a4a2c", "#7c4026", "#935232", "#814429"], escuro: "#3b170b", claro: "#c98150", semente: 8 }), .42), -20, -1.15, -3.4, 24, .22);
  kit.caixa(mesa, 250, 14, 28, plastico("#4a2338", .6), -20, -15.2, -3.6);

  // TV, com a tela em um material próprio para achar o lugar dela na foto
  const vidro = new T.MeshStandardMaterial({ color: "#07080a" }), lilas = plastico("#8f8399", .5), roxo = plastico("#5d5268", .5), giroTv = -.15, lugarTv = [11.6, 0, -3.2], largo = 12.9, alto = 9.7, meio = [-.95, 8.35];
  const t = k.televisor(objeto(...lugarTv, { giro: giroTv, traco: 2 }), vidro, { x: 0, z: 0, w: 17.4, h: 14.6, d: 12, tela: [largo, alto, ...meio], corpo: lilas, aro: roxo });
  k.grade(t, 13, -7.3, 1, .02, { h: 1.2 }); k.caixa(t, 3.5, 1.3, .12, plastico("#6d6179", .5), 5.4, .95, .02, null, .06); k.caixa(t, 1.2, .6, .22, luz("#ff3b26", .9), 6.3, 1.3, .1, null, .06);
  k.repetir(t, k.gCaixa(.5, .5, .2, .06), roxo, [6.7, 7.5].flatMap((x) => [4.8, 6.2, 7.6, 9].map((y) => [x, y, .02]))); k.letreiro(t, "COLOR 20", .46, "#e9e2f2", -1.6, 2.7, .015, { de: "frente", espaco: 6 });
  k.repetir(t, k.gCaixa(.05, .28, 4.6, .01), liso("#2c2538", .9), Array.from({ length: 9 }, (_, i) => [7.98, 4.4 + i * .62, -6.4]));
  const av = k.plugues(t, -3.3, 1.7, .02, ["#e8b71e", "#e9e6df", "#c22a22"], -1);

  // Console, controle e fios
  const con = objeto(-2.9, 0, 3.1, { giro: -.36, esc: 1.42, traco: 2 }), dentro = new T.Group(); con.add(dentro); await console3d(dentro, "snes");
  const ctl = objeto(12.4, .95, 7.2, { giro: -.12, esc: 1.26, traco: 2, ordem: "YXZ" }); ctl.rotation.x = .46; controle(kit, ctl, "snes");
  cena.updateMatrixWorld(true);
  // Nome na frente dos botões, esticado para ser lido mesmo com a tampa quase deitada
  const nome = textura(760, 130, (c, w, h) => { c.font = "800 100px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffffff"; c.fillText("SUPER NINTENDO", w / 2, h * .54, w - 10); });
  const tampa = con.worldToLocal(new T.Raycaster(con.localToWorld(new T.Vector3(0, 9, 3.6)), new T.Vector3(0, -1, 0)).intersectObject(con)[0].point);
  kit.impresso(con, nome, 6.9, 1.25, "#3f3a4c", 0, tampa.y + .02, 3.62);
  const em = (g, ...p) => g.localToWorld(new T.Vector3(...p)).toArray(), fio = plastico("#241f33", .5), porta = em(con, -1.75, .64, 5), saida = em(con, -1.75, .64, 6.6);
  kit.caixa(con, 1.5, .62, 1, plastico("#5b5866", .5), -1.75, .34, 5.2, null, .12);
  kit.cabo(chao(), [em(ctl, 0, .5, -1.9), em(ctl, 0, .5, -3.4), [14.6, .3, 3], [19.4, .24, 3.4], [20.4, .24, 6.6], [18.4, .24, 9.4], [11, .24, 10], [4, .24, 9.6], [-1.4, .24, 10.4], saida, porta], .2, fio);
  kit.cabo(chao(), [em(con, 1, .8, -5), em(con, 1.2, .3, -6.6), [5.2, .22, -2.2], ...av], .2, fio);

  // Objetos da mesa
  // A cúpula vira para a frente, para a lâmpada acesa aparecer. Ela não faz sombra: quem recorta a luz é o próprio foco.
  const luminaria = k.luminaria(chao(-10.8, 0, -6.6, -.12), 0, 0, { cor: "#7650a6", luzCor: "#ffc566" }), cupula = luminaria.children.find((c) => c.isGroup);
  cupula.rotation.set(-.78, 0, .3, "YXZ"); cupula.traverse((m) => { m.castShadow = false; });
  k.lapis(chao(-6.3, 0, -9.4), 0, 0, "#7a4636", ["#e8504a", "#f2b63c", "#46b07c", "#d76bc0", "#4f8bff"]);
  k.livros(chao(24.8, 0, -1.4, -.24), 0, 0, 0, [["#3a4aa8", 7.6, 1.5, "ATLAS DO MUNDO"], ["#c23a60", 7, 1.3, "CONTOS", .06], ["#1f8a86", 7.4, 1.4, "CIÊNCIAS", -.05], ["#6b3fb0", 6.8, 1.2, "REVISTAS", .08]]);
  // Prateleira com a planta que cai na frente da TV
  k.caixa(chao(20, 19.8, -3), 17, .7, 3.4, plastico("#7a3a40", .5), 0, 0, 0, null, .1);
  const plantas = chao(20, 0, 0); k.folhagem(plantas, [[-8, 20.6, -1, 2.4, 8], [-6, 20.8, -1.2, 3.4, 10], [-4, 20.6, -1, 2.6, 8], [-2, 20.8, -.8, 4, 11], [0, 20.8, -1, 6.2, 16], [2, 20.6, -.8, 8.8, 22], [3.8, 20.8, -1, 5.4, 14], [6, 20.6, -1, 4, 11]], ["#4f9a3e", "#7dbb4a", "#3a7d3a", "#a6d25e"], { tam: 1.35 });

  const abajur = new T.SpotLight("#ffb054", 1700, 60, 1.05, 1, 1.55); abajur.position.set(-7.2, 10.6, -5); abajur.target.position.set(-3.6, 0, 2.4);
  abajur.castShadow = true; abajur.shadow.mapSize.set(2048, 2048); abajur.shadow.bias = -.0006; abajur.shadow.normalBias = .06; abajur.shadow.radius = 5; cena.add(abajur, abajur.target);

  const larg = W / P, alt = H / P, camera = new T.OrthographicCamera(DIREITA - larg, DIREITA, BAIXO + alt, BAIXO, .1, 260), el = .36;
  camera.position.set(0, Math.sin(el) * 90, Math.cos(el) * 90); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
  const frente = pixelar(cena, camera, W, H, { amostras: 3 });

  // Lugar da tela na foto: canto de cima à esquerda e os dois lados, em pixels
  const ponto = (x, y) => { const p = t.localToWorld(new T.Vector3(x, y, -1.2)).project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  const folga = .15, o = ponto(meio[0] - largo / 2 - folga, meio[1] + alto / 2 + folga), a = ponto(meio[0] + largo / 2 + folga, meio[1] + alto / 2 + folga), b = ponto(meio[0] - largo / 2 - folga, meio[1] - alto / 2 - folga);
  const tv = { x: o[0], y: o[1], ladoX: [a[0] - o[0], a[1] - o[1]], ladoY: [b[0] - o[0], b[1] - o[1]] };

  // Luz que a TV joga no quarto, em branco: a página pinta com a cor do jogo que está passando.
  const soTv = [[8.4, 8.6, 2.6, 190], [9.4, 4.2, 5.4, 60]].map(([x, y, z, f]) => { const p = new T.PointLight("#ffffff", f, 40, 1.5); p.position.set(x, y, z); return p; }), acesas = [];
  cena.traverse((m) => { if (m.isLight && m.visible) { m.visible = false; acesas.push(m); } }); cena.add(...soTv); const ambiente = cena.environment; cena.environment = null;
  const folhas = plantas, fraca = (m) => { for (let p = m; p; p = p.parent) if (p === t || p === folhas) return true; return false; }; // a tela quase não ilumina a própria TV
  const apagados = new Map(), clarao = foto(cena, camera, W, H, (m) => { if (m.material === vidro) return new T.MeshBasicMaterial({ color: 0 }); if (!m.material.emissive) return m.material; if (!apagados.has(m.material)) { const c = m.material.clone(); c.emissiveIntensity = 0; if (fraca(m)) c.color.multiplyScalar(.32); apagados.set(m.material, c); } return apagados.get(m.material); });
  cena.remove(...soTv); acesas.forEach((l) => { l.visible = true; }); cena.environment = ambiente;

  // A tela vira um buraco, com o reflexo do vidro e a borda escura por cima.
  const branco = new T.MeshBasicMaterial({ color: "#ffffff" }), preto = new T.MeshBasicMaterial({ color: "#000000", side: T.DoubleSide });
  const furo = foto(cena, camera, W, H, (m) => (m.material === vidro ? branco : m.material.transparent ? null : preto)).getContext("2d").getImageData(0, 0, W, H).data;
  const g = frente.getContext("2d"), antes = g.getImageData(0, 0, W, H).data, contorno = (i) => antes[i] === 18 && antes[i + 1] === 15 && antes[i + 2] === 50; // o traço escuro não recebe luz
  reduzir([frente], 144, .035);
  const img = g.getImageData(0, 0, W, H), det = tv.ladoX[0] * tv.ladoY[1] - tv.ladoX[1] * tv.ladoY[0];
  const luzTv = clarao.getContext("2d").getImageData(0, 0, W, H), NIVEIS = 9;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, d = BAYER[y % 4][x % 4] / 16;
    const forca = Math.max(luzTv.data[i], luzTv.data[i + 1], luzTv.data[i + 2]) / 255; let nivel = contorno(i) ? 0 : Math.floor(forca * NIVEIS + d * .9);
    if (furo[i] > 127) {
      nivel = 0; const px = x + .5 - tv.x, py = y + .5 - tv.y, u = (px * tv.ladoY[1] - py * tv.ladoY[0]) / det, v = (py * tv.ladoX[0] - px * tv.ladoX[1]) / det;
      const borda = Math.min(u, 1 - u, v * .8, (1 - v) * .8), brilho = u + v * .72 < .34 && u > .05 && v > .06 ? .13 : u + v * .72 > .38 && u + v * .72 < .43 && u > .05 && v > .06 ? .09 : 0;
      img.data.set(borda < .022 ? [8, 6, 30, 150] : borda < .045 ? [8, 6, 30, 70] : brilho ? [255, 255, 255, Math.round(brilho * 255)] : [0, 0, 0, 0], i);
    }
    luzTv.data.set([255, 255, 255, Math.round(Math.min(nivel, NIVEIS) / NIVEIS * 255)], i);
  }
  g.putImageData(img, 0, 0); clarao.getContext("2d").putImageData(luzTv, 0, 0);
  return { frente, brilho: clarao, tv };
}
