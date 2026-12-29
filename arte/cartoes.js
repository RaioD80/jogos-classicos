// Monta a imagem de cada cartão: caixa do jogo, console e controle.
import { T, caixa, adesivo, textura, imagem, fio, pixelar } from "./base.js";
import { cena } from "./cenas.js";
import * as C from "./consoles.js";

const JOGOS = {
  "river-raid": { titulo: ["RIVER", "RAID"], fonte: "italic 900 {}px Gabarito", cor: "#b3263f", tinta: "#ffffff", cena: "rio", console: C.atari, controle: C.joystick, ec: 1.5, ek: 1.32, fio: false },
  "super-mario-bros": { titulo: ["SUPER", "MARIO", "BROS."], fonte: "{}px Bungee", cor: "#1c3f94", tinta: "#ff9a3d", cena: "blocos", console: C.nes, controle: C.controleNes, ec: 1.3, ek: 1.45 },
  "super-mario-world": { titulo: ["SUPER", "MARIO", "WORLD"], fonte: "{}px 'Luckiest Guy'", cor: "#f2b91d", tinta: "#ffffff", cena: "ovo", console: (r) => C.snes(r), controle: C.controleSnes, ec: 1.28, ek: 1.25 },
  "sonic": { titulo: ["SONIC", "THE HEDGEHOG"], fonte: "italic {}px 'Bowlby One'", cor: "#1a56c4", tinta: "#ffd83d", cena: "looping", console: C.mega, controle: C.controleMega, ec: 1.18, ek: 1.22 },
  "top-gear": { titulo: ["TOP", "GEAR"], fonte: "italic {}px 'Racing Sans One'", cor: "#2a2350", tinta: "#ffd83d", cena: "estrada", etiqueta: "corrida", console: (r) => C.snes(r), controle: C.controleSnes, ec: 1.2, ek: 1.12, dupla: true },
  "final-fantasy-vii": { titulo: ["FINAL", "FANTASY VII"], fonte: "700 {}px Cinzel", cor: "#12262e", tinta: "#f4f7f5", cena: "reator", console: C.ps1, controle: C.controlePs, ec: 1.22, ek: 1.12 },
  "zelda": { titulo: ["THE LEGEND OF", "ZELDA", "OCARINA OF TIME"], fonte: "900 {}px Cinzel", cor: "#d3a02c", tinta: "#a31515", borda: "#fff1c2", cena: "ocarina", console: C.n64, controle: C.controleN64, ec: 1.18, ek: 1.12 },
  "gta-san-andreas": { titulo: ["GTA", "SAN ANDREAS"], fonte: "{}px 'Permanent Marker'", cor: "#1d1a26", tinta: "#ffffff", cena: "praia", console: C.ps2, controle: () => C.controlePs("#34323f", "#6b697d", true), ec: 1.02, ek: 1.12, alto: true },
};
export const NOMES = Object.keys(JOGOS);

async function caixaDoJogo(j) {
  const g = new T.Group(), W = 10.2, H = 14, D = 2.2, E = 60;
  const arte = await imagem(cena(j.cena));
  caixa(g, W, H, D, j.cor);
  const frente = textura(W * E, H * E, (k, w, h) => {
    k.fillStyle = j.cor; k.fillRect(0, 0, w, h);
    // Título: cada linha ocupa a largura, sem passar de uma altura máxima.
    k.textAlign = "center"; k.textBaseline = "alphabetic"; k.lineJoin = "round";
    const area = h * .385, linhas = j.titulo.map((t) => {
      k.font = j.fonte.replace("{}", 100);
      const larg = k.measureText(t).width;
      return { t, tam: Math.min(150, (w * .84) / larg * 100) };
    });
    const soma = linhas.reduce((a, l) => a + l.tam * .92, 0), f = Math.min(1, area / soma);
    let y = h * .035 + (area - soma * f) / 2;
    linhas.forEach(({ t, tam }) => {
      k.font = j.fonte.replace("{}", tam * f); y += tam * f * .92;
      k.strokeStyle = j.borda ?? "#0e0d2b"; k.lineWidth = tam * f * .16; k.strokeText(t, w / 2, y - tam * f * .06);
      k.fillStyle = j.tinta; k.fillText(t, w / 2, y - tam * f * .06);
    });
    const topo = h * .45, m = w * .06, aw = w - m * 2, ah = h - topo - m;
    const esc = Math.max(aw / arte.width, ah / arte.height), sw = aw / esc, sh = ah / esc;
    k.fillStyle = "#0e0d2b"; k.fillRect(m - 8, topo - 8, aw + 16, ah + 16);
    k.imageSmoothingEnabled = false; k.drawImage(arte, (arte.width - sw) / 2, (arte.height - sh) / 2, sw, sh, m, topo, aw, ah);
  });
  adesivo(g, W, H, frente, 0, H / 2, D / 2 + .02);
  return g;
}

// Etiqueta do cartucho com a mesma cena da caixa.
async function selo(nome) {
  const arte = await imagem(cena(nome));
  return textura(480, 270, (k, w, h) => { k.drawImage(arte, 0, (arte.height - arte.width * h / w) / 2, arte.width, arte.width * h / w, 0, 0, w, h); });
}

export async function cartao(nome) {
  const j = JOGOS[nome], s = new T.Scene(), N = 264;
  s.add(new T.HemisphereLight("#ffffff", "#a5a1c8", 2.5));
  const sol = new T.DirectionalLight("#fff6e6", 2.7); sol.position.set(-5, 12, 12); s.add(sol);
  const camera = new T.OrthographicCamera(-13.2, 13.2, 13.2, -13.2, .1, 200), el = .47;
  camera.position.set(0, Math.sin(el) * 80, Math.cos(el) * 80); camera.lookAt(0, 0, 0);
  camera.position.y += 6.6; // sobe o enquadramento
  const por = (o, x, z, giro, esc = 1) => { o.position.set(x, 0, z); o.rotation.y = giro; o.scale.setScalar(esc); o.userData.contorno = true; s.add(o); return o; };

  por(await caixaDoJogo(j), -6, -3.6, .4);
  const con = por(j.console(await selo(j.etiqueta ?? j.cena)), j.alto ? 7 : j.dupla ? 5.6 : 4.9, j.alto ? -2 : j.dupla ? -2.4 : 1.2, j.dupla ? .3 : -.42, j.ec);
  // Jogo de dois jogadores: um segundo controle ao lado do primeiro.
  const ctl = por(j.controle(), j.fio === false ? -3.6 : j.dupla ? -5.4 : -2, j.dupla ? 10.4 : 9.6, j.fio === false ? .35 : -.14, j.ek * (j.fio === false ? 1 : 1.08));
  if (j.fio !== false) { ctl.rotation.order = "YXZ"; ctl.rotation.x = .5; ctl.position.y = 1; } // inclinado para mostrar os botões
  if (j.dupla) {
    const outro = por(j.controle(), 6.2, 10, .16, j.ek * 1.08);
    outro.rotation.order = "YXZ"; outro.rotation.x = .5; outro.position.y = 1;
    s.updateMatrixWorld(true);
    const g = new T.Group(); g.userData.contorno = true; s.add(g);
    [[ctl, -2, -1.4], [outro, 1.2, .6]].forEach(([c, px, desvio]) => {
      const a = c.localToWorld(new T.Vector3(0, .4, -1.1)), b = con.localToWorld(new T.Vector3(px, .6, 4.1));
      fio(g, [a.toArray(), [a.x + desvio * .4, .5, a.z - 1.4], [(a.x + b.x) / 2 + desvio, .25, (a.z + b.z) / 2], [b.x, .4, b.z + .8], b.toArray()], .2, "#2f2d3b");
    });
  } else if (j.fio !== false) {
    s.updateMatrixWorld(true);
    const a = ctl.localToWorld(new T.Vector3(1.6, .4, -1.3)), b = con.localToWorld(new T.Vector3(j.alto ? 1 : 3.4, .5, j.alto ? 3.4 : 3.6));
    const g = new T.Group(); g.userData.contorno = true; s.add(g);
    fio(g, [a.toArray(), [a.x + 2.2, .5, a.z - .7], [a.x + 5.2, .25, a.z + .9], [b.x + 1.2, .25, b.z + 2.6], [b.x + .5, .4, b.z + .9], b.toArray()], .2, "#2f2d3b");
  }
  return pixelar(s, camera, N, N, { sombra: [-.22, 1, .1], niveis: 20 });
}
