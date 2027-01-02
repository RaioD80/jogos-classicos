// Wii U branco, o modelo básico.
import { MeshStandardMaterial } from "../lib/three.js";
import { outraCor, comCores } from "../cores.js";
import * as CONTROLES from "../controles-modernos.js";
import { mapa } from "../comodos/wiiu.js";
import wiiu from "./wiiu.js";

export default outraCor(wiiu, { "#17181b": "#efeee8", "#1d1e22": "#e2e1da", "#9da2ab": "#8f939b" }, {
  controle: (k, g) => CONTROLES.wiiu(comCores(k, { "#17181b": "#efeee8", "#26272c": "#dddcd6", "#2c2d33": "#e4e3dd", "#2b2c31": "#d3d3cf", "#c9ccd4": "#6a6d75" }), g, { tela: new MeshStandardMaterial({ color: "#000000", roughness: .5, emissive: "#ffffff", emissiveMap: mapa(), emissiveIntensity: 1.05 }) }),
  sobre: "No lançamento, em 2012, havia dois Wii U. O branco era o básico, mais barato, com só 8 GB para guardar jogos. O preto vinha com 32 GB, uma base para carregar o GamePad e um jogo na caixa.",
  ficha: [["Lançamento", "2012"], ...wiiu.ficha.slice(1, 4), ["Mudou", "A cor e a memória interna, de 8 GB no lugar de 32 GB"]],
});
