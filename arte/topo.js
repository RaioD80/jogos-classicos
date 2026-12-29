// Cena do topo da página: escrivaninha à noite, com TV de tubo, console e abajur.
import { T, caixa, cil, por, laje, redondo, adesivo, textura, imagem, fio, cor, pixelar } from "./base.js";
import { cena } from "./cenas.js";
import { snes, controleSnes } from "./consoles.js";

const acaso = (n) => { const v = Math.sin(n * 91.7) * 43758.5453; return v - Math.floor(v); };

const madeira = (base, veio) => textura(1024, 512, (k, w, h) => {
  k.fillStyle = base; k.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 8) for (let x = acaso(y) * -200; x < w; x += 60 + acaso(x + y) * 220) {
    k.globalAlpha = .1 + acaso(x * 3 + y) * .4; k.fillStyle = acaso(x + y * 7) > .5 ? veio : "#d98a4a"; k.fillRect(x, y, 40 + acaso(y + x) * 180, 4);
  }
  k.globalAlpha = .8; k.fillStyle = veio; for (let y = 124; y < h; y += 128) k.fillRect(0, y, w, 4);
});

const janela = () => textura(700, 560, (k, w, h) => {
  const g = k.createLinearGradient(0, 0, 0, h);
  [[0, "#1a1466"], [.3, "#4a2a9c"], [.52, "#a83fae"], [.7, "#f2659a"], [.85, "#ffa07a"]].forEach(([p, c]) => g.addColorStop(p, c));
  k.fillStyle = g; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { k.fillStyle = "#fff4d8"; const t = acaso(i) > .75 ? 6 : 3; k.fillRect(acaso(i + 5) * w, acaso(i + 40) * h * .42, t, t); }
  k.fillStyle = "#c9508f"; [[40, 300, 220], [330, 270, 180], [420, 330, 260], [120, 360, 160]].forEach(([x, y, l]) => k.fillRect(x, y, l, 12));
  [["#5a2a80", .62, 60], ["#1c1550", .72, 80]].forEach(([c, alt, l], n) => {
    for (let i = 0, x = -20; x < w; i++, x += l * (.8 + acaso(i + n * 9) * .5)) {
      const y = h * (alt - acaso(i * 3 + n) * .2);
      k.fillStyle = c; k.fillRect(x, y, l, h);
      if (n && acaso(i + 70) > .55) k.fillRect(x + l * .45, y - 34, 8, 40);
      if (n) for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) if (acaso(i * 31 + a * 7 + b) > .5) { k.fillStyle = "#ffc95c"; k.fillRect(x + 12 + b * 20, y + 16 + a * 24, 9, 11); }
    }
  });
});

const cartaz = () => textura(300, 380, (k, w, h) => {
  k.fillStyle = "#a07cc4"; k.fillRect(0, 0, w, h); k.fillStyle = "#38246e"; k.fillRect(16, 16, w - 32, h - 32);
  // Robozinho próprio
  const px = ["....#....", "...###...", ".#######.", ".#.###.#.", ".#######.", "...###...", "#########", "#.#####.#", "#.#####.#", "..#...#..", ".##...##."];
  k.fillStyle = "#c39be0"; px.forEach((l, y) => [...l].forEach((c, x) => c === "#" && k.fillRect(60 + x * 20, 60 + y * 20, 20, 20)));
  k.fillRect(60, 310, 180, 12);
});

const telaTv = async () => {
  const arte = await imagem(cena("tv"));
  return textura(960, 760, (k, w, h) => {
    k.fillStyle = "#0b0a24"; k.fillRect(0, 0, w, h);
    k.beginPath(); k.moveTo(50, 30); k.quadraticCurveTo(w / 2, -4, w - 50, 30); k.quadraticCurveTo(w - 14, 34, w - 16, 70);
    k.quadraticCurveTo(w + 4, h / 2, w - 16, h - 70); k.quadraticCurveTo(w - 14, h - 34, w - 50, h - 30);
    k.quadraticCurveTo(w / 2, h + 4, 50, h - 30); k.quadraticCurveTo(14, h - 34, 16, h - 70); k.quadraticCurveTo(-4, h / 2, 16, 70); k.quadraticCurveTo(14, 34, 50, 30);
    k.clip(); k.drawImage(arte, 0, 0, w, h);
    k.fillStyle = "#ffffff18"; k.beginPath(); k.moveTo(0, 0); k.lineTo(w * .5, 0); k.lineTo(0, h * .6); k.fill();
  });
};

export async function topo() {
  const s = new T.Scene();
  const obj = (x, y, z, giro = 0, esc = 1, contorno = true) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = giro; g.scale.setScalar(esc); g.userData.contorno = contorno; s.add(g); return g; };

  // Parede, janela e cartaz
  const parede = obj(0, 0, -8, 0, 1, false);
  por(parede, new T.PlaneGeometry(120, 60), "#1f1b6b", 0, 10, 0);
  const jan = obj(-1.5, 5.6, -7.8);
  por(jan, new T.PlaneGeometry(14, 11.2), new T.MeshBasicMaterial({ map: janela() }), 0, 5.6, 0);
  [-7, 0, 7].forEach((x) => caixa(jan, .6, 11.6, .5, "#3b2463", x, 0, .1)); [0, 6.4, 11.2].forEach((y) => caixa(jan, 14.6, .55, .6, "#3b2463", 0, y, .1));
  caixa(jan, 16, .5, 1.6, "#4b2c70", 0, -.5, .5);
  const car = obj(10.6, 9, -7.8); car.rotation.z = .03;
  adesivo(car, 4.4, 5.6, cartaz(), 0, 2.8, .1);

  // Mesa
  const mesa = obj(9, 0, 0), tampo = cor("#ffffff", { map: madeira("#a85a34", "#6b302a") });
  caixa(mesa, 48, 1.3, 17, tampo, 0, -1.3, 0);
  caixa(mesa, 47, 5, 15.6, "#3a1c3c", 0, -6.3, -.3);

  // TV
  const tv = obj(18.8, 0, -2.2, -.16), casco = "#8d7a9a";
  caixa(tv, 9, .5, 6, "#3a3050", 0, 0, -1);
  laje(tv, redondo(13, 11.2, 1), 2.6, casco, 0, 6.1, .2, .3, { rx: Math.PI / 2 });
  caixa(tv, 10.6, 8.6, 4.4, "#6a5a7c", 0, 1.6, -3.4);
  adesivo(tv, 9.6, 7.5, await telaTv(), -.6, 6.9, 2.86).material = new T.MeshBasicMaterial({ map: (await telaTv()) });
  [[0, 10.9, 10.4, .28], [0, 2.75, 10.4, .28]].forEach(([, y, w, h]) => caixa(tv, w, h, .3, "#5a4a6c", -.6, y, 2.7));
  [-5.65, 4.45].forEach((x) => caixa(tv, .28, 8.3, .3, "#5a4a6c", x, 2.75, 2.7));
  for (let i = 0; i < 8; i++) caixa(tv, .13, 1, .1, "#4a3c5c", -4.6 + i * .32, 1.15, 2.8);
  caixa(tv, 2.6, .8, .1, "#5a4a6c", 3.4, 1.2, 2.8); caixa(tv, .9, .45, .2, new T.MeshBasicMaterial({ color: "#ff4b3e" }), 4, 1.38, 2.8);
  for (let i = 0; i < 7; i++) caixa(tv, .1, .16, 2.4, "#3a3050", 5.32, 4 + i * .5, -3.6);

  // Console, com cartucho, e controle
  const arteCart = await imagem(cena("ovo"));
  const con = snes(textura(480, 270, (k, w, h) => k.drawImage(arteCart, 0, 130, 960, 540, 0, 0, w, h)));
  con.position.set(5.6, 0, 1.6); con.rotation.y = -.3; con.scale.setScalar(1.06); con.userData.contorno = true; s.add(con);
  const ctl = controleSnes(); ctl.position.set(16, .75, 5.6); ctl.rotation.order = "YXZ"; ctl.rotation.set(.42, -.08, 0); ctl.scale.setScalar(1.12); ctl.userData.contorno = true; s.add(ctl);
  const fios = obj(0, 0, 0);
  fio(fios, [[17.6, .8, 4], [19, .5, 3.2], [22, .25, 3.3], [23.4, .25, 4.6], [21.6, .25, 5.9], [19.6, .5, 5.8]], .17, "#2a2340");
  fio(fios, [[11, .4, .6], [12.6, .25, 1.4], [13.6, .25, 2.6], [15.4, .4, 3.9]], .17, "#2a2340");
  fio(fios, [[2.2, .8, 5.3], [2, .7, 6.4], [1.9, .3, 8], [1.9, -.6, 8.8], [2, -5, 8.9]], .2, "#2a2340");

  // Abajur
  const ab = obj(5.6, 0, -4.4), roxo = "#6b4a96";
  cil(ab, 1.9, 2.1, .5, roxo, 0, 0, 0);
  const haste = (x1, y1, x2, y2) => { const l = Math.hypot(x2 - x1, y2 - y1); caixa(ab, .3, l, .3, "#8a5aa0", (x1 + x2) / 2, (y1 + y2) / 2 - l / 2, 0, { rz: -Math.atan2(x2 - x1, y2 - y1) }); };
  haste(-.2, .4, .9, 8.4); haste(.3, .4, 1.4, 8.4);
  const cab = new T.Group(); cab.position.set(2.6, 8.4, .8); cab.rotation.set(-.62, 0, .34); ab.add(cab);
  por(cab, new T.CylinderGeometry(.9, 2.6, 2.6, 40, 1, true), cor("#7d53a8", { side: T.DoubleSide }), 0, 0, 0);
  cil(cab, .7, .9, .8, roxo, 0, 1.2, 0);
  por(cab, new T.CircleGeometry(2.45, 40), new T.MeshBasicMaterial({ color: "#ffd564" }), 0, -1.2, 0, { rx: Math.PI / 2 }).material.side = T.DoubleSide;
  por(cab, new T.SphereGeometry(1.15, 24, 16), new T.MeshBasicMaterial({ color: "#fffbe0" }), 0, -1.25, 0, { colado: true });

  // Porta-lápis
  const pot = obj(11, 0, -1.6);
  cil(pot, 1, .95, 2.4, "#7a4636", 0, 0, 0);
  [["#e8504a", .45, .16], ["#f2b63c", -.35, -.14], ["#46b07c", .05, .02], ["#d76bc0", -.65, -.24], ["#4f8bff", .7, .28]].forEach(([c, x, rz], i) => { cil(pot, .17, .17, 3.6 - i * .15, c, x, .7, (i % 2) * .4 - .2, { rz: -rz }); });

  // Livros
  const liv = obj(28.8, 0, .4, -.22);
  [["#3f4fb0", 6.4, 0, 0], ["#d03c66", 6, 1.35, .05], ["#1f8a86", 6.3, 2.6, -.04], ["#6b3fb0", 5.8, 3.85, .06]].forEach(([c, l, y, giro]) => {
    const b = new T.Group(); b.position.y = y; b.rotation.y = giro; liv.add(b);
    caixa(b, l, .2, 5, c, 0, 0, 0); caixa(b, l, .2, 5, c, 0, 1.05, 0); caixa(b, l, 1.2, .3, c, 0, 0, 2.4); caixa(b, l - .5, .85, 4.6, "#e6d3bd", 0, .2, -.1);
    [-l / 2 + .7, l / 2 - .9].forEach((x) => caixa(b, .35, 1.22, .32, "#ffc552", x, 0, 2.41, { colado: true }));
  });

  // Prateleira com planta
  const pra = obj(22, 14.9, -6);
  caixa(pra, 13, .6, 3, "#7a3a40", 0, 0, 0);
  const folha = new T.Shape(); folha.moveTo(0, 0); folha.bezierCurveTo(.9, -.2, .9, -1.1, 0, -1.8); folha.bezierCurveTo(-.9, -1.1, -.9, -.2, 0, 0);
  const planta = obj(22, 14.9, -4.2), verdes = ["#74cc4a", "#a4e85c", "#4fa648", "#d0f56e"];
  const ramo = (x, desce, n, semente) => { for (let i = 0; i < n; i++) {
    const t = i / n, a = acaso(semente + i), g = new T.ShapeGeometry(folha);
    const m = por(planta, g, cor(verdes[Math.floor(acaso(semente * 3 + i) * 4)], { side: T.DoubleSide }), x + Math.sin(t * 5 + semente) * .7 + (i % 2 ? .5 : -.5), 1.4 - t * desce, a * 1.2, { rz: (i % 2 ? .8 : -.8) + (a - .5), ry: (a - .5) * .9, plano: true });
    m.scale.setScalar(.75 + a * .45);
  } };
  [[-6, 2.4, 6], [-4.6, 1.8, 5], [-3, 2.2, 6], [-1.4, 1.6, 5], [.2, 2, 6], [1.8, 2.6, 6], [3.2, 6.4, 11], [4.6, 9.4, 15], [6, 4.4, 9]].forEach(([x, d, n], i) => ramo(x, d, n, i * 13 + 2));

  // Luzes: noite roxa, abajur quente e brilho azul da TV
  s.add(new T.HemisphereLight("#8d7cff", "#5a2a5e", 1.6));
  const lua = new T.DirectionalLight("#b08cff", .7); lua.position.set(-10, 14, 16); s.add(lua);
  const lamp = new T.SpotLight("#ffab45", 2300, 70, 1.25, .7, 1.7); lamp.position.set(8.8, 10.4, -1.6); lamp.target.position.set(5.4, 0, 4.2);
  lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -.002; lamp.shadow.normalBias = .05; s.add(lamp, lamp.target);
  const halo = new T.PointLight("#ff9440", 420, 24, 1.6); halo.position.set(8.6, 8.2, -4.4); s.add(halo);
  const quente = new T.PointLight("#ff9c4c", 330, 46, 1.6); quente.position.set(9, 8, 14); s.add(quente);
  const azul = new T.PointLight("#6fb4ff", 60, 18, 1.6); azul.position.set(16.5, 6, 4.4); s.add(azul);

  const W = 960, H = 320;
  const camera = new T.PerspectiveCamera(20, W / H, 1, 300);
  camera.position.set(2, 14.5, 58); camera.lookAt(2, 5.4, 0);
  return pixelar(s, camera, W, H, { fundo: true, niveis: 22, contorno: [16, 11, 46], claro: 1.3, escuro: .6 });
}
