// Motor 3D: um cômodo com a mesa, a TV e o console ligado nela.
// O console se abre em camadas, gira, e a câmera voa até a peça com defeito. O que está longe do foco fica desfocado.
// Cada console vem de um arquivo da pasta "oficinas"; os cômodos ficam na pasta "comodos".
import {
  WebGLRenderer, WebGLRenderTarget, DepthTexture, HalfFloatType, Scene, PerspectiveCamera, OrthographicCamera, Group, Mesh, BoxGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3,
  MeshBasicMaterial, MeshStandardMaterial, ShaderMaterial, HemisphereLight, DirectionalLight, PointLight, PMREMGenerator, NeutralToneMapping, PCFShadowMap, CanvasTexture, SRGBColorSpace,
  CustomBlending, SrcAlphaFactor, OneMinusSrcAlphaFactor, OneFactor, ZeroFactor, BackSide, Raycaster, Vector2, Vector3, Box3, Color,
} from "./lib/three.js";
import { criarKit, contato } from "./pecas.js";
import { mobilia } from "./moveis.js";
import { criarMedia } from "./tela.js";

const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const mais = (a, b, v) => a + (b - a) * v;

// Sala usada só nos reflexos, com as cores do cômodo.
export function reflexos(renderer, { parede = "#ece6dc", mesa = "#caa775", teto = "#fffaf2", lado = "#fff6ea", outro = "#d5e4ff" } = {}) {
  const sala = new Scene();
  const painel = (w, h, d, x, y, z, cor, forca, extra) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(cor).multiplyScalar(forca), ...extra }));
    m.position.set(x, y, z); sala.add(m);
  };
  painel(40, 24, 40, 0, 6, 0, parede, .55, { side: BackSide });
  painel(40, .2, 40, 0, -5.8, 0, mesa, .5);
  painel(16, .2, 9, -3, 17, 2, teto, 11);
  painel(.2, 11, 16, -19, 8, 0, lado, 6);
  painel(.2, 9, 5, 19, 8, -6, outro, 7);
  painel(14, 5, .2, 4, 11, -19, outro, 5);
  painel(22, 5, .2, 0, 5, 19, teto, 2.6);
  const g = new PMREMGenerator(renderer), mapa = g.fromScene(sala, .025).texture;
  g.dispose();
  return mapa;
}

// Tela da TV, com a animação do jogo acesa por trás. A imagem quadrada vai para o tubo, com vidro que reflete a sala,
// linhas e cantos mais escuros. A imagem larga vai para a tela fina, que é fosca e lisa, como a dos portáteis.
function telaDaTv(map, { width, height }, fina = width / height > 1.5) {
  const tamanho = `vec2(${width}., ${height}.)`;
  const m = new MeshStandardMaterial({ color: "#07080a", roughness: fina ? .3 : .16, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: fina ? 1.05 : 1.15 });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `
      vec2 pt = vEmissiveMapUv * ${tamanho}, larg = fwidth(pt), meio = floor(pt + .5);
      meio += clamp((pt - meio) / max(larg, vec2(1e-4)), -.5, .5);
      vec3 luzTela = texture2D(emissiveMap, meio / ${tamanho}).rgb;
      ${fina ? "" : `luzTela *= mix(1., .8 + .28 * sin(fract(pt.y) * 3.14159), 1. - smoothstep(.25, .6, larg.y));
      vec2 beira = vEmissiveMapUv * 2. - 1.; luzTela *= 1.06 - .34 * dot(beira, beira) * .5;`}
      totalEmissiveRadiance *= luzTela;`);
  };
  return m;
}

const VERTICE = "varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const DISTANCIA = `uniform sampler2D prof; uniform float perto, longe, foco, faixa, folga; uniform vec2 usado, fim;
  vec2 em(vec2 p) { return min(p, fim) * usado; } // a foto pode ocupar só um canto da textura
  float dist(vec2 p) { float z = texture2D(prof, em(p)).x; return perto * longe / (longe - z * (longe - perto)); }
  float borrao(vec2 p, float console) { return smoothstep(0., 1., (dist(p) - foco - console * folga) / faixa); }`;

// Os materiais do cômodo gravam alfa zero, para a lente saber o que é cenário e o que é console.
const marcarCenario = (m) => Object.assign(m, m.transparent
  ? { blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor }
  : { blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: ZeroFactor });

/** Fotografa a cena e desfoca o que está atrás do foco, como a lente de uma câmera. */
function criarLente(renderer) {
  const tela = new Scene(), camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1), folha = new Mesh(new PlaneGeometry(2, 2));
  folha.frustumCulled = false; tela.add(folha);
  const comuns = { cor: { value: null }, prof: { value: null }, perto: { value: 1 }, longe: { value: 200 }, foco: { value: 40 }, faixa: { value: 20 }, folga: { value: 0 }, usado: { value: new Vector2(1, 1) }, fim: { value: new Vector2(1, 1) } };
  const desfoque = new ShaderMaterial({
    uniforms: { ...comuns, passo: { value: new Vector2() } }, depthTest: false, depthWrite: false, vertexShader: VERTICE,
    fragmentShader: `varying vec2 u; uniform sampler2D cor; uniform vec2 passo; ${DISTANCIA}
      void main() {
        vec4 meio = texture2D(cor, em(u)); float c0 = borrao(u, meio.a), peso = 1.; vec3 soma = meio.rgb;
        if (c0 > .01) for (int i = 1; i < 44; i++) {
          float r = sqrt(float(i) / 44.) * c0, a = float(i) * 2.39996; vec2 p = u + vec2(cos(a), sin(a)) * r * passo;
          vec4 s = texture2D(cor, em(p)); float m = smoothstep(r - .14, r + .02, borrao(p, s.a));
          soma += min(s.rgb, vec3(3.)) * m; peso += m;
        }
        gl_FragColor = vec4(soma / peso, c0);
      }`,
  });
  const revelar = new ShaderMaterial({
    uniforms: { ...comuns, borrado: { value: null }, usadoB: { value: new Vector2(1, 1) }, passo: { value: new Vector2() }, sombra: { value: .5 }, luz: { value: 1 } }, depthTest: false, depthWrite: false, vertexShader: VERTICE,
    fragmentShader: `varying vec2 u; uniform sampler2D cor, borrado; uniform vec2 passo, usadoB; uniform float sombra, luz; ${DISTANCIA}
      vec4 borrada(vec2 p) { return texture2D(borrado, min(p, 1. - passo * .5) * usadoB); }
      void main() {
        vec4 b = (borrada(u + passo * vec2(.7, .3)) + borrada(u + passo * vec2(-.3, .7)) + borrada(u - passo * vec2(.7, .3)) + borrada(u + passo * vec2(.3, -.7))) / 4., n = texture2D(cor, em(u)); float c = borrao(u, n.a);
        vec3 nitido = mix(n.rgb, min(n.rgb, b.rgb * 1.4 + .03), smoothstep(.02, .1, c)); // sem pontinhos claros na borda do que está desfocado
        vec3 f = mix(nitido, b.rgb, smoothstep(.04, .3, c) * smoothstep(0., .5, b.a / max(c, .001)));
        vec2 q = u - .5; f *= luz * (1. - dot(q, q) * sombra);
        gl_FragColor = vec4(f, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 220.;
      }`,
  });
  let foto = null, meia = null;
  return {
    tamanho(w, h) {
      foto?.depthTexture.dispose(); foto?.dispose(); meia?.dispose();
      foto = new WebGLRenderTarget(w, h, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(w, h) });
      meia = new WebGLRenderTarget(Math.ceil(w / 2), Math.ceil(h / 2), { type: HalfFloatType, depthBuffer: false });
    },
    // Prepara os programas da placa de vídeo sem segurar a página. O three.js precisa saber que o destino é uma foto.
    preparar(cena, olho) {
      const destino = new WebGLRenderTarget(1, 1);
      renderer.setRenderTarget(destino);
      const pronto = renderer.compileAsync(cena, olho);
      renderer.setRenderTarget(null); destino.dispose();
      return pronto;
    },
    // escala: parte da foto que é usada, de 0 a 1. Muda a qualquer momento, sem criar outra foto.
    fotografar(cena, olho, { foco, faixa, folga, raio, sombra, luz, escala }) {
      const w = Math.round(foto.width * escala), h = Math.round(foto.height * escala), mw = Math.ceil(w / 2), mh = Math.ceil(h / 2);
      [[foto, w, h], [meia, mw, mh]].forEach(([f, a, b]) => { f.viewport.set(0, 0, a, b); f.scissor.set(0, 0, a, b); f.scissorTest = true; });
      comuns.usado.value.set(w / foto.width, h / foto.height); comuns.fim.value.set(1 - .5 / w, 1 - .5 / h);
      revelar.uniforms.usadoB.value.set(mw / meia.width, mh / meia.height); revelar.uniforms.passo.value.set(1 / mw, 1 / mh);
      comuns.cor.value = foto.texture; comuns.prof.value = foto.depthTexture;
      Object.assign(comuns.perto, { value: olho.near }); Object.assign(comuns.longe, { value: olho.far });
      comuns.foco.value = foco; comuns.faixa.value = faixa; comuns.folga.value = folga; revelar.uniforms.luz.value = luz;
      desfoque.uniforms.passo.value.set(raio / olho.aspect, raio);
      revelar.uniforms.borrado.value = meia.texture; revelar.uniforms.sombra.value = sombra;
      renderer.setRenderTarget(foto); renderer.render(cena, olho);
      folha.material = desfoque; renderer.setRenderTarget(meia); renderer.render(tela, camera);
      folha.material = revelar; renderer.setRenderTarget(null); renderer.render(tela, camera);
    },
  };
}

// Leva um fio que já existe para um caminho novo. Só troca os números: criar outro a cada quadro travava a abertura do console.
const RUMO = new Vector3(), LADO = new Vector3(), CIMA = new Vector3();
/** Fio enrolado, como o de telefone. mola: o raio de cada volta e quantas voltas ele dá pelo caminho. */
function enrolar(curva, [R, voltas], passos) {
  const lado = new Vector3(0, 1, 0), cima = new Vector3(), meio = Array.from({ length: passos + 1 }, (_, i) => curva.getPointAt(i / passos));
  const pontos = meio.map((p, i) => {
    RUMO.subVectors(meio[Math.min(passos, i + 1)], meio[Math.max(0, i - 1)]).normalize(); lado.addScaledVector(RUMO, -lado.dot(RUMO));
    if (lado.lengthSq() < 1e-6) lado.set(RUMO.y, RUMO.z, RUMO.x).addScaledVector(RUMO, -RUMO.dot(lado));
    lado.normalize(); cima.crossVectors(RUMO, lado); const t = i / passos, a = t * voltas * Math.PI * 2, r = R * Math.min(1, t * 8, (1 - t) * 8);
    return p.clone().addScaledVector(lado, Math.cos(a) * r).addScaledVector(cima, Math.sin(a) * r);
  });
  return { getPoint: (t) => pontos[Math.round(t * passos)] };
}
function estender(fio, curva, raio) {
  const { tubularSegments: passos, radialSegments: faces } = fio.parameters, pos = fio.attributes.position, normal = fio.attributes.normal;
  const pontos = Array.from({ length: passos + 1 }, (_, i) => curva.getPoint(i / passos));
  LADO.set(0, 1, 0);
  for (let i = 0, k = 0; i <= passos; i++) {
    const { x, y, z } = pontos[i];
    RUMO.subVectors(pontos[Math.min(passos, i + 1)], pontos[Math.max(0, i - 1)]).normalize();
    // Mantém o lado do passo anterior, para o fio não torcer.
    LADO.addScaledVector(RUMO, -LADO.dot(RUMO));
    if (LADO.lengthSq() < 1e-6) LADO.set(RUMO.y, RUMO.z, RUMO.x).addScaledVector(RUMO, -RUMO.dot(LADO));
    LADO.normalize(); CIMA.crossVectors(RUMO, LADO);
    for (let j = 0; j <= faces; j++, k++) {
      const a = (j / faces) * Math.PI * 2, s = Math.sin(a), c = -Math.cos(a);
      const nx = c * LADO.x + s * CIMA.x, ny = c * LADO.y + s * CIMA.y, nz = c * LADO.z + s * CIMA.z;
      normal.setXYZ(k, nx, ny, nz); pos.setXYZ(k, x + raio * nx, y + raio * ny, z + raio * nz);
    }
  }
  pos.needsUpdate = normal.needsUpdate = true;
}

/**
 * Monta a cena em etapas e devolve uma promessa, para a página continuar rolando enquanto o cômodo fica pronto.
 * oficina: o que vem de um arquivo da pasta "oficinas". trocar(oficina) tira o console da mesa e põe outro no lugar, no mesmo cômodo.
 * montar(kit, etiqueta, telaPropria) cria as peças do console e devolve as medidas do enquadramento:
 * largo e alto (console montado), abre (altura extra ao desmontar), centro e sobe (altura do olhar), piso (base apoiada na mesa),
 * saida (tomada do cabo da TV, atrás) e porta (tomada do controle, na frente). As duas valem para o console montado.
 *   Um quarto número diz para que lado a tomada olha: 0 é a frente. presa: o controle é soldado no console e não solta quando ele abre.
 * pose(v): para o console que fica em pé e deita para abrir. Com v = 1 ele está em pé e com v = 0, deitado. Devolve x, y, z, rx, rz e
 * noAr (altura acima do apoio: a câmera acompanha e a mancha de sombra some).
 * pisoEmPe: base apoiada na mesa enquanto ele está em pé. escala: tamanho do console na mesa, para os que são desenhados maiores do que são.
 * escondidas: peças que só aparecem no próprio defeito. semTv: o console não liga na TV, que fica apagada e sem o cabo.
 * telaPropria(): material com a imagem do jogo, para o console que tem tela.
 * controle(k, grupo): desenha o controle que vem com este modelo. Sem ele, fica o que já estava na mesa.
 * comodo(kit, tela) monta o ambiente e devolve as luzes, a vista e o caminho dos cabos.
 * tv: canvas com a animação do jogo. painel(): largura, em pixels, coberta pelo texto à direita.
 * etiqueta: jogo impresso no cartucho, quando não é o jogo principal do console.
 * etiquetas: lista onde entram os nomes das camadas. letreiro: aviso que aponta para a peça escolhida.
 */
export async function criarModelo(canvas, oficina, { tv, aoTocar, aoEscolher, etiquetas, letreiro, etiqueta, painel = () => 0 }) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const lente = criarLente(renderer);

  const cena = new Scene(), camera = new PerspectiveCamera(28, 1, 4, 160);

  // ---------- Cômodo ----------
  const imagemTv = new CanvasTexture(tv); imagemTv.colorSpace = SRGBColorSpace; imagemTv.generateMipmaps = false; imagemTv.minFilter = imagemTv.magFilter;
  const ambiente = new Group(); cena.add(ambiente);
  const kitSala = criarKit(ambiente), telaSala = telaDaTv(imagemTv, tv), luzDaTela = telaSala.emissiveIntensity, sala = oficina.comodo(kitSala, telaSala);
  kitSala.fundir();
  cena.background = new Color(sala.fundo ?? "#1a1510");
  cena.environment = reflexos(renderer, sala.reflexo);
  cena.environmentIntensity = sala.reflexo?.forca ?? .42;
  cena.add(new HemisphereLight(...sala.ceu));
  const sol = new DirectionalLight(sala.sol.cor, sala.sol.forca), solDe = new Vector3(...sala.sol.de);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = sala.sol.suave ?? 3.5; sol.shadow.bias = -.0004; sol.shadow.normalBias = .04;
  Object.assign(sol.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 70 });
  sol.shadow.camera.updateProjectionMatrix();
  cena.add(sol, sol.target);
  (sala.pontos ?? []).forEach(([cor, forca, x, y, z, alcance]) => { const p = new PointLight(cor, forca, alcance, 1.7); p.position.set(x, y, z); cena.add(p); });
  // A TV ilumina a mesa com a cor média da imagem.
  const brilhoTv = new PointLight("#ffffff", 0, 34, 1.5), corMedia = criarMedia();
  if (sala.tv) brilhoTv.position.set(...sala.tv.frente);
  cena.add(brilhoTv);

  await new Promise((ok) => setTimeout(ok)); // o navegador atende a rolagem antes da próxima etapa

  // ---------- Console ----------
  // O que está na mesa agora. Trocar de modelo monta outro conjunto destes e joga o velho fora.
  // GIRO: posição do console na mesa. Ao abrir, ele gira mais um pouco. giroSolto: rumo do cabo enquanto não há console.
  let modelo, palco, pe, mancha, kit, medidas, camadas, alvos, escala, contorno, GIRO, giroSolto;
  const parado = matchMedia("(prefers-reduced-motion: reduce)"), ABRE_GIRANDO = parado.matches ? 0 : .3;
  // A tela do próprio console fica virada para cima e pegaria o sol como um espelho. Por isso é mais fosca.
  const telaPropria = () => Object.assign(telaDaTv(imagemTv, tv, true), { roughness: .8 });
  // Peças que só existem no próprio defeito, como a película da tela descolando.
  const escondida = (m) => medidas.escondidas?.includes(m.userData.peca);

  function porNaMesa({ montar }) {
    modelo = new Group(); palco = new Group(); cena.add(palco); palco.add(modelo);
    kit = criarKit(modelo); medidas = montar(kit, etiqueta, telaPropria); ({ camadas, alvos } = kit);
    kit.fundir();
    modelo.rotation.order = "YXZ";
    escala = medidas.escala ?? 1; palco.scale.setScalar(escala);
    contorno = Math.hypot(...medidas.piso) / 2 * escala + .7; GIRO = medidas.giro ?? -.42; giroSolto ??= GIRO;
    alvos.forEach((m) => { m.visible = !escondida(m); });

    mancha = new Mesh(new PlaneGeometry(1, 1), marcarCenario(new MeshBasicMaterial({ map: contato(), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1 })));
    mancha.rotation.x = -Math.PI / 2; mancha.position.y = .012;
    pe = new Group(); pe.add(mancha); palco.add(pe);
    // O suporte continua em pé na mesa quando o console deita.
    camadas.forEach((c) => c.solta && pe.add(c.g));

    etiquetas?.replaceChildren();
    camadas.forEach((c) => {
      // Cantos de cada camada, para a etiqueta saber onde a peça está na tela.
      const y = c.g.position.y; c.g.position.y = 0; c.g.updateMatrixWorld(true);
      const { min, max } = new Box3().setFromObject(c.g); c.g.position.y = y;
      c.cantos = [min.x, max.x].flatMap((a) => [min.z, max.z].map((b) => new Vector3(a, (min.y + max.y) / 2, b)));
      c.meio = min.clone().add(max).multiplyScalar(.5); c.tamanho = max.clone().sub(min); c.mao = c.fora = 0;
      if (!c.nome || !etiquetas) return;
      c.etiqueta = document.createElement("li");
      const botao = document.createElement("button"); botao.type = "button"; botao.textContent = c.nome;
      botao.addEventListener("click", () => aoEscolher(c.nome));
      c.etiqueta.append(botao); etiquetas.append(c.etiqueta);
    });
    ligarCabos();
    // Sem ligação com a TV, ela fica apagada. O jogo aparece na tela do próprio console.
    telaSala.emissiveIntensity = medidas.semTv ? 0 : luzDaTela;
    if (kitSala.pluguesDaTv) kitSala.pluguesDaTv.visible = !medidas.semTv;
  }

  // Libera a memória da placa de vídeo. A imagem do jogo continua em uso na TV.
  function descartar(grupo) {
    const usados = new Set();
    grupo.traverse((m) => { if (!m.isMesh) return; m.geometry.dispose(); if (m.isInstancedMesh) m.dispose(); usados.add(m.material); });
    usados.forEach((m) => { [m.map, m.emissiveMap].forEach((t) => t && t !== imagemTv && t.dispose()); m.dispose(); });
    grupo.removeFromParent();
  }

  // ---------- Cabos ----------
  // Saem do console, contornam o que estiver no caminho e chegam ao destino. Quando o console abre, soltam da tomada.
  // de e para: tomadas do console que saiu e do que entrou.
  const eixo = new Vector3(0, 1, 0);
  const cabos = [[sala.cabo, "saida"], [sala.controle, "porta"]].filter(([c]) => c).map(([c, lugar]) => {
    const raio = c.raio ?? .17, reta = new CatmullRomCurve3([new Vector3(), new Vector3(1, 0, 0)]);
    const fio = new Mesh(new TubeGeometry(reta, c.mola ? c.mola[1] * 12 : 110, raio, c.mola ? 6 : 8), kitSala.plastico(c.cor ?? "#1d1c20", .55, .05)), plugue = new Group();
    kitSala.caixa(plugue, .62, .42, .9, kitSala.plastico(c.plugue ?? "#26252a", .5), 0, -.21, .3, null, .1);
    kitSala.tubo(plugue, .16, .7, kitSala.plastico(c.plugue ?? "#26252a", .5), 0, 0, .6).rotation.x = Math.PI / 2;
    fio.castShadow = fio.receiveShadow = true; fio.frustumCulled = false;
    const grupo = new Group(); grupo.add(fio, plugue); cena.add(grupo);
    return { ...c, lugar, de: null, para: null, tomada: new Vector3(), lado: 1, grupo, fio, plugue, raio, chave: "" };
  });
  function ligarCabos() {
    cabos.forEach((c) => {
      const lugar = medidas[c.lugar], ligado = !!lugar && !(medidas.semTv && c.lugar === "saida");
      c.grupo.visible = ligado; c.chave = "";
      if (!ligado) return;
      const nova = new Vector3(...lugar).multiplyScalar(escala);
      c.de = c.para ?? nova; c.para = nova; c.lado = lugar[3] ?? (lugar[2] < 0 ? Math.PI : 0); c.presa = !!medidas.presa && c.lugar === "porta"; c.plugue.visible = !c.presa;
    });
  }
  function passarCabos() {
    // Solto da tomada, o cabo descansa sempre no mesmo lugar da mesa, mesmo que o console gire ou seja trocado.
    const sai = suave(0, .4, troca), abre = Math.max(suave(.02, .3, abertura), sai), antiga = suave(.4, .95, troca);
    cabos.forEach((c) => {
      const solta = c.presa ? sai : abre, giroCabo = mais(modelo.rotation.y, mais(GIRO, giroSolto, antiga) + ABRE_GIRANDO, solta), chave = [giroCabo, solta, antiga].map((n) => n.toFixed(3)).join();
      if (c.chave === chave || !c.grupo.visible) return;
      c.chave = chave; c.tomada.lerpVectors(c.para, c.de, antiga);
      const fora = new Vector3(Math.sin(c.lado), 0, Math.cos(c.lado)).applyAxisAngle(eixo, giroCabo);
      const p0 = c.tomada.clone().applyAxisAngle(eixo, giroCabo).addScaledVector(fora, solta * 3); p0.y = mais(c.tomada.y, .22, solta);
      c.plugue.position.copy(p0); c.plugue.rotation.y = Math.atan2(fora.x, fora.z);
      const y = c.raio + (c.mola?.[0] ?? .02), p1 = p0.clone().addScaledVector(fora, 1.5), p2 = p0.clone().addScaledVector(fora, 2.7); p1.y = mais(p0.y, y, .35); p2.y = y;
      const [ax, , az] = c.caminho[0], raio = Math.max(contorno, Math.hypot(p2.x, p2.z)), de = Math.atan2(p2.z, p2.x);
      let volta = Math.atan2(az, ax) - de; volta -= Math.round(volta / (2 * Math.PI)) * 2 * Math.PI;
      const n = Math.floor(Math.abs(volta) / .7), arco = Array.from({ length: n }, (_, i) => { const a = de + volta * (i + 1) / (n + 1), r = mais(raio, Math.hypot(ax, az), (i + 1) / (n + 1)); return new Vector3(Math.cos(a) * r, y, Math.sin(a) * r); });
      const pontos = [p0.clone().addScaledVector(fora, c.presa ? 0 : 1.1), p1, p2, ...arco, ...c.caminho.map((q) => new Vector3(...q))];
      const curva = new CatmullRomCurve3(pontos, false, "centripetal"); estender(c.fio.geometry, c.mola ? enrolar(curva, c.mola, c.fio.geometry.parameters.tubularSegments) : curva, c.raio);
    });
  }

  porNaMesa(oficina);
  kitSala.materiais().forEach(marcarCenario);

  // ---------- Controle ----------
  // O modelo novo pode trazer o controle dele, no mesmo lugar da mesa. Aí o que estava lá sai junto com o console, com fio e tudo.
  let controleNovo = null, desenhoAtual, levaControle = false;
  function porControle({ controle }) {
    const { camada, lugar } = kitSala.controleDaMesa ?? {};
    desenhoAtual = controle;
    if (controleNovo) { descartar(controleNovo); controleNovo = null; }
    if (!camada) return;
    camada.visible = !controle;
    if (!controle) return;
    controleNovo = new Group(); ambiente.add(controleNovo);
    const kitNovo = criarKit(controleNovo);
    mobilia(kitNovo).controle(null, controle, ...lugar, [0, 0]);
    kitNovo.fundir(); kitNovo.materiais().forEach(marcarCenario);
  }
  porControle(oficina);

  // A fonte de fora é um móvel do cômodo. Ela sai da mesa quando o modelo tem a fonte por dentro ou traz outra.
  let comFonte = true, levaFonte = false;
  const usaFonte = ({ fonteDaSala = true }) => fonteDaSala;
  function porFonte(nova) { comFonte = usaFonte(nova); if (sala.fonte) sala.fonte.visible = comFonte; }
  porFonte(oficina);

  // ---------- Movimento ----------
  // chegada: 0 mostra o cômodo, 1 está diante do console. abertura: 0 montado, 1 em camadas. voo: 1 está perto de uma peça.
  // troca: 0 é o console na mesa e 1, no alto, fora da vista. etapa: o que a troca de modelo está esperando.
  let troca = 0, metaTroca = 0, trocando = false, etapa = null, abrirDepois = 0, vista = null, vistaAntiga = null;
  let giro = GIRO, abertura = 0, metaAbertura = 0, chegada = 0, metaChegada = 0, voo = 0, perto = null, destaque = null, tingido = false, teto = Infinity;
  let mexeu = true, tvNova = true, sombraVelha = true, posicaoDaSombra = "", vez = 0, arrasto = null, brilho = .22, largura = 0, altura = 0, preso = 0, antes = 0, visivel = true, acesa = false, ajuste = true;
  // Parte dos pixels em uso, para a cena parada e em movimento. tempos: duração dos últimos quadros, em segundos.
  let parada = 1, andando = 1, espera = .8;
  const tempos = [];
  const alvo = { x: 0, y: 0, z: 0, d: 20, elev: .52, raio: 5 }, LARANJA = new Color("#ff8a00"), foco = new Vector3(), caixaPeca = new Box3(), ponto = new Vector3();

  function ajustar() {
    largura = canvas.clientWidth; altura = canvas.clientHeight;
    if (!largura || !altura) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, largura * altura > 7e5 ? 1.5 : 2));
    renderer.setSize(largura, altura, false);
    const t = renderer.getDrawingBufferSize(new Vector2()); lente.tamanho(t.x, t.y);
    camera.aspect = largura / altura; preso = parseFloat(getComputedStyle(canvas.parentElement).top) || 0;
    mexeu = true;
  }
  // Mudar o tamanho apaga o desenho. Por isso o ajuste espera o próximo quadro, que já desenha de novo.
  new ResizeObserver(() => { ajuste = true; }).observe(canvas);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);

  function posicionar() {
    // Quem fica em pé deita primeiro, e só depois as camadas se separam.
    const { pose, piso, pisoEmPe = piso } = medidas, emPe = pose ? 1 - suave(0, .5, abertura) : 0, aberto = pose ? Math.max(0, (abertura - .36) / .64) : abertura;
    const { x: dx = 0, y: dy = 0, z: dz = 0, rx = 0, rz = 0, noAr = 0 } = pose?.(emPe) ?? {};
    // A base fica na mesa e as outras camadas sobem.
    const vira = giro + ABRE_GIRANDO * abertura, sem = Math.sin(vira), cos = Math.cos(vira), y0 = -Math.min(...camadas.filter((c) => !c.solta).map((c) => c.y + c.sobe * aberto));
    modelo.rotation.set(rx, vira, rz); pe.rotation.y = vira; modelo.position.set(dx * cos + dz * sem, y0 + dy, dz * cos - dx * sem);
    mancha.scale.set(mais(piso[0], pisoEmPe[0], emPe) * 1.5, mais(piso[1], pisoEmPe[1], emPe) * 1.5, 1); mancha.material.opacity = (1 - suave(0, 3, noAr)) * (1 - suave(0, .3, troca));
    const alto = 32 * suave(0, 1, troca), doControle = levaControle ? alto : 0;
    palco.position.y = alto;
    [kitSala.controleDaMesa?.camada, controleNovo, cabos.find((c) => c.lugar === "porta")?.grupo].forEach((g) => { if (g) g.position.y = doControle; });
    if (sala.fonte) sala.fonte.position.y = levaFonte ? alto : 0;
    // A camada escolhida vem para a mão: chega perto da câmera e o resto fica desfocado atrás.
    // Quando uma peça é escolhida, as camadas que estão por cima dela sobem e saem de cena.
    camadas.forEach((c) => {
      const m = suave(0, 1, c.mao), [ax, ay, az, gx = 0] = c.mover?.(aberto, abertura) ?? [0, 0, c.frente * aberto], y = c.y + c.sobe * aberto + ay;
      c.g.position.set(ax * (1 - m) - 15 * sem * m, mais(y, 13 - (c.solta ? 0 : y0), m) + c.fora * 18, az + 15 * cos * m);
      c.g.rotation.x = gx * (1 - m); // a tampa do portátil que abre como um caderno
      c.g.visible = c.fora < .97;
    });
    const meia = Math.tan((camera.fov * Math.PI) / 360), coberto = painel(), livre = Math.max(.35, (largura - coberto) / altura), cabe = (alto, largo) => Math.max(alto / 2 / meia, largo / 2 / (meia * livre));
    const v = sala.vista, perna = suave(0, 1, chegada), longe = { x: v.x, y: v.y, z: v.z, d: cabe(v.alto, v.largo), elev: v.elev };
    const console = { x: 0, y: (medidas.centro + medidas.sobe * abertura + y0 + noAr * .5) * escala, z: 0, d: cabe(medidas.alto + medidas.abre * abertura, medidas.largo) * escala + 3, elev: mais(.4, .5, abertura) };
    // Durante a troca, a câmera passa do enquadramento do modelo velho para o do novo.
    if (vistaAntiga) { const e = suave(.3, .95, troca); console.y = mais(console.y, vistaAntiga.y, e); console.d = mais(console.d, vistaAntiga.d, e); }
    vista = console;
    const base = Object.fromEntries(Object.keys(longe).map((k) => [k, mais(longe[k], console[k], perna)]));
    if (destaque) {
      palco.updateMatrixWorld(true);
      caixaPeca.makeEmpty();
      alvos.forEach((m) => { if (m.userData.peca === destaque && !m.userData.fio) caixaPeca.expandByObject(m); }); // aponta para a fonte, e não para o fio dela
      caixaPeca.getCenter(foco);
      // Peça pequena é vista mais de perto; conjunto espalhado, de mais longe.
      const raio = caixaPeca.getSize(ponto).length() / 2;
      Object.assign(alvo, { x: foco.x, y: foco.y, z: foco.z, d: Math.min(console.d * .62, Math.max(console.d * .25, (raio + .9 * escala) / (meia * Math.min(1, livre)))), elev: .62, raio: raio + 1.5 });
    } else if (perto) {
      // Camada deitada é vista mais de cima; o cartucho em pé, de frente.
      const { meio, tamanho: t, g } = perto, mx = meio.x + g.position.x, mz = meio.z + g.position.z, alta = t.y > t.z * 1.4, e = alta ? .2 : .86;
      const alturaVista = (alta ? t.y : t.y * Math.cos(e) + (Math.abs(t.x * sem) + Math.abs(t.z * cos)) * Math.sin(e)) * .5 + .3;
      Object.assign(alvo, { x: (mx * cos + mz * sem) * escala, y: (meio.y + g.position.y + (perto.solta ? 0 : y0)) * escala, z: (mz * cos - mx * sem) * escala, d: (Math.max(alturaVista / meia, ((Math.abs(t.x * cos) + Math.abs(t.z * sem)) * .5 + .3) / (meia * livre)) + t.z * .25) * escala, elev: e, raio: Math.hypot(t.x, t.z) / 2 * escala + .5 });
    }
    const f = suave(0, 1, voo), r = Object.fromEntries(Object.keys(base).map((k) => [k, mais(base[k], alvo[k], f)]));
    camera.position.set(r.x, r.y + Math.sin(r.elev) * r.d, r.z + Math.cos(r.elev) * r.d);
    camera.lookAt(r.x, r.y, r.z);
    // O texto cobre a direita; as etiquetas pedem um pouco de espaço à esquerda.
    const folga = -(largura - coberto) * (largura < 520 ? .1 : .055) * abertura * (1 - f);
    camera.near = Math.min(4, r.d * .28); // peça pequena é vista tão de perto que sairia cortada
    camera.setViewOffset(largura, altura, coberto / 2 + folga, 0, largura, altura);
    // Na sala tudo fica nítido até a TV. Perto do console, o fundo desfoca logo atrás dele.
    foto.foco = r.d + mais(mais(v.nitido ?? 16, 1, perna), alvo.raio, f); foto.faixa = mais(mais(18, 11, perna), 9, f); foto.folga = 7 * perna * (1 - f);
    foto.raio = mais(mais(.006, .017, perna), .026, f); foto.sombra = mais(.55, .8, perna);
    passarCabos();
    // A peça na mão fica longe da mesa, no ponto (0, 13, 15): a área da sombra vai com ela.
    const naMao = suave(0, 1, Math.max(...camadas.map((c) => c.mao)));
    sol.target.position.set(0, 13 * naMao * escala, 18 * naMao * escala - 3); sol.position.copy(solDe).add(sol.target.position);
    // A câmera pode andar à vontade: a sombra só fica velha quando alguma peça muda de lugar.
    const posicao = [abertura, vira, troca, ...camadas.flatMap((c) => [c.mao, c.fora])].map((n) => n.toFixed(4)).join();
    if (posicao !== posicaoDaSombra) { posicaoDaSombra = posicao; sombraVelha = true; }
  }
  const foto = { foco: 40, faixa: 20, folga: 0, raio: .01, sombra: .5, luz: 0, escala: 1 };

  // O letreiro fica no alto, com um traço até a peça com defeito ou só com o nome da camada vista de perto.
  function apontar() {
    const forca = destaque || perto ? suave(.6, 1, voo) : 0;
    letreiro.style.opacity = forca; letreiro.style.visibility = forca ? "visible" : "hidden";
    if (!forca) return;
    const livre = largura - painel(), w = letreiro.offsetWidth, h = letreiro.offsetHeight, topo = letreiro.offsetTop, traco = letreiro.lastElementChild;
    if (destaque) ponto.set(foco.x, caixaPeca.max.y, foco.z).project(camera); else ponto.set(0, 0, 0);
    const x = (ponto.x + 1) / 2 * largura, y = (1 - ponto.y) / 2 * altura, esq = Math.max(12, Math.min(livre - w - 12, x - w * .5));
    // No fim da página o rodapé empurra a cena para cima: o letreiro desce junto para continuar na tela, sem passar da peça.
    const espaco = Math.max(0, y - topo - h), desce = Math.min(Math.max(0, preso - canvas.getBoundingClientRect().top), destaque ? Math.max(0, espaco - 14) : altura - topo - h);
    letreiro.style.transform = `translate(${(destaque ? esq : 20).toFixed(1)}px, ${desce.toFixed(1)}px)`;
    traco.hidden = !destaque || espaco < 10;
    traco.style.left = `${Math.max(16, Math.min(w - 22, x - esq)).toFixed(1)}px`; traco.style.height = `${(espaco - desce).toFixed(1)}px`;
  }

  // Cada etiqueta fica à esquerda, na altura da camada, com um traço até ela.
  function etiquetar() {
    if (letreiro) apontar();
    if (!etiquetas) return;
    const forca = Math.max(0, abertura * 4 - 3) * (1 - voo);
    etiquetas.style.opacity = forca; etiquetas.style.visibility = forca ? "visible" : "hidden";
    if (!forca) return;
    camera.updateMatrixWorld(); palco.updateMatrixWorld(true);
    let anterior = -99;
    camadas.filter((c) => c.etiqueta).map((c) => {
      let x = 9, y = 0;
      c.cantos.forEach((v) => { ponto.copy(v).applyMatrix4(c.g.matrixWorld).project(camera); if (ponto.x < x) { x = ponto.x; y = ponto.y; } });
      return { c, x: (x + 1) / 2 * largura, y: (1 - y) / 2 * altura };
    }).sort((a, b) => a.y - b.y).forEach(({ c, x, y }) => {
      y = anterior = Math.max(y, anterior + 24);
      c.etiqueta.style.transform = `translateY(${y.toFixed(1)}px)`;
      c.etiqueta.style.width = `${Math.max(0, x - 6).toFixed(1)}px`;
    });
  }

  // tinta: cor que a peça ganha (plástico amarelado). tira: parte que some para a peça de dentro aparecer. Pode ser uma lista.
  function destacar(peca, { tinta, tira } = {}) {
    destaque = peca; tingido = !!tinta;
    const donas = camadas.filter((c) => { let tem = false; c.g.traverse((m) => { tem ||= !!peca && m.userData.peca === peca; }); return tem; });
    alvos.forEach((m) => { m.visible = m.userData.peca === peca || (!escondida(m) && ![].concat(tira ?? []).includes(m.userData.peca)); });
    teto = donas.some((c) => !c.solta) ? Math.max(...donas.map((c) => c.y + c.sobe)) : Infinity;
    kit.materiais().forEach((m) => {
      const { cor, brilho: emite, forca } = m.userData, dela = m.userData.peca === peca, some = !!peca && !dela;
      // As outras peças escurecem para a escolhida aparecer.
      m.color.copy(cor).multiplyScalar(some ? .4 : 1); m.emissive.copy(emite); m.emissiveIntensity = !some ? forca : m.emissiveMap ? forca * .35 : 0;
      // tinta muda a cor da peça (plástico amarelado); sem ela, a peça brilha em laranja. A tela não: nela aparece a imagem com o defeito.
      if (peca && dela) { if (tinta) m.color.set(tinta); else if (!m.emissiveMap) m.emissive.copy(LARANJA); }
    });
    mexeu = sombraVelha = true;
  }

  // Aproxima um valor da meta com a mesma velocidade em telas rápidas e lentas.
  const seguir = (v, meta, vel, dt) => { if (v === meta) return v; mexeu = true; const n = parado.matches ? meta : v + (meta - v) * (1 - Math.exp(-dt * vel)); return Math.abs(meta - n) < .0008 ? meta : n; };

  function acenderTv() {
    imagemTv.needsUpdate = true;
    const [r, g, b] = corMedia(tv);
    brilhoTv.color.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace); brilhoTv.intensity = !sala.tv || medidas.semTv ? 0 : sala.tv.brilho ?? 120;
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    const dt = Math.min(.1, (agora - antes) / 1000); antes = agora;
    if (!visivel) { etapa?.pular(); return; }
    if (foto.luz > .4 && tempos.push(dt) > 5) tempos.shift(); // os primeiros quadros, com tudo ainda carregando, não contam
    if (ajuste) { ajuste = false; ajustar(); }
    if (!largura) return;
    chegada = seguir(chegada, metaChegada, 4, dt); abertura = seguir(abertura, metaAbertura, 7, dt); voo = seguir(voo, destaque || perto ? 1 : 0, 4.5, dt); troca = seguir(troca, metaTroca, 5, dt);
    camadas.forEach((c) => { c.mao = seguir(c.mao, c === perto ? 1 : 0, 5, dt); c.fora = seguir(c.fora, c.y + c.sobe > teto ? 1 : 0, 5, dt); });
    const pulsa = destaque && !tingido;
    const pisca = pulsa && !parado.matches, moveu = mexeu;
    if (pisca) brilho = .2 + Math.sin(agora / 420) * .16;
    foto.luz = parado.matches ? 1 : Math.min(1, foto.luz + dt * 1.4); // a sala acende aos poucos
    if (!mexeu && !tvNova && !pisca && !sombraVelha && foto.luz === 1 && acesa) return;
    acesa = foto.luz === 1;
    if (pulsa) kit.materiais().forEach((m) => { if (m.userData.peca === destaque) m.emissiveIntensity = brilho; });
    if (mexeu) posicionar();
    if (etapa?.chegou()) etapa.pronto();
    if (tvNova) acenderTv();
    mexeu = tvNova = false;
    // Refazer a sombra dobra o trabalho do quadro. Durante o movimento, ela é refeita um quadro sim, outro não.
    if (sombraVelha && (!moveu || vez++ % 2 === 0)) { renderer.shadowMap.needsUpdate = true; sombraVelha = false; }
    lente.fotografar(cena, camera, foto);
    etiquetar();
    acompanhar(moveu, dt);
  }

  // Aparelho que não acompanha desenha com menos pixels. Em movimento ninguém nota, e a imagem volta ao normal quando a cena para.
  // As esperas são em segundos, não em quadros: o aparelho mais lento é o que precisa mudar antes.
  function acompanhar(moveu, dt) {
    // Vale o tempo do meio entre os últimos cinco, para um tropeço isolado não contar. A TV troca de imagem a cada 32 ms.
    const ritmo = tempos.length < 5 ? 0 : [...tempos].sort((a, b) => a - b)[2], lento = ritmo > (moveu ? .02 : .038);
    if (lento && andando > .6) { andando = Math.max(.6, andando * Math.sqrt(.018 / ritmo)); tempos.length = 0; }
    espera = lento && !moveu ? espera - dt : .8; // a cena parada só perde nitidez se continuar lenta
    if (espera < 0) { parada = Math.max(.6, parada * .85); espera = .8; }
    const meta = moveu ? Math.min(andando, parada) : parada;
    foto.escala = Math.abs(meta - foto.escala) < .02 ? meta : mais(foto.escala, meta, 1 - Math.exp(-dt * 22));
  }

  // ---------- Troca de modelo ----------
  // Espera um pedaço do movimento terminar. Com o cômodo fora da tela não há quadros: vai direto para o fim.
  const esperar = (chegou, fim) => new Promise((ok) => {
    const pronto = () => { etapa = null; ok(); };
    etapa = { chegou, pronto, pular: () => { fim(); mexeu = true; pronto(); } };
  });

  /** O console fecha, sai pelo alto, e o outro desce no lugar dele. Uma troca precisa terminar antes da outra começar. */
  async function trocar(nova) {
    trocando = true; abrirDepois = metaAbertura; metaAbertura = 0; perto = null; destacar(null); mexeu = true;
    cabos.forEach((c) => { c.de = c.para; }); giroSolto = GIRO; levaControle = nova.controle !== desenhoAtual; levaFonte = usaFonte(nova) !== comFonte;
    await esperar(() => abertura < .03, () => { abertura = 0; });
    metaTroca = 1; mexeu = true;
    await esperar(() => troca > .95, () => { troca = 1; });
    troca = 1;
    const velho = palco; vistaAntiga = vista;
    porNaMesa(nova); porControle(nova); porFonte(nova);
    // Fica escondido até a placa de vídeo ter tudo pronto, para não travar no meio do caminho.
    palco.visible = false; giro = GIRO; mexeu = true;
    descartar(velho);
    await lente.preparar(cena, camera);
    palco.visible = sombraVelha = mexeu = true; metaTroca = 0;
    await esperar(() => troca < .05, () => { troca = 0; });
    trocando = false; vistaAntiga = null; metaAbertura = abrirDepois; mexeu = true;
  }

  const girar = (d) => { giro += d; mexeu = true; };
  canvas.addEventListener("pointerdown", (e) => { arrasto = { x: e.clientX, y: e.clientY, andou: 0 }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!arrasto) return;
    const d = e.clientX - arrasto.x;
    arrasto.andou += Math.abs(d) + Math.abs(e.clientY - arrasto.y);
    arrasto.x = e.clientX; arrasto.y = e.clientY;
    girar(d * .008);
  });
  canvas.addEventListener("pointercancel", () => { arrasto = null; });
  canvas.addEventListener("pointerup", (e) => {
    const foiToque = arrasto && arrasto.andou < 6;
    arrasto = null;
    if (!foiToque) return;
    const q = canvas.getBoundingClientRect(), raio = new Raycaster();
    raio.setFromCamera(new Vector2(((e.clientX - q.left) / q.width) * 2 - 1, 1 - ((e.clientY - q.top) / q.height) * 2), camera);
    const peca = raio.intersectObjects(destaque ? alvos : camadas.map((c) => c.g), true)[0]?.object.userData.peca;
    if (peca && !trocando) aoTocar(peca);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); girar(e.key === "ArrowLeft" ? -.2 : .2); }
  });

  await lente.preparar(cena, camera);
  requestAnimationFrame(quadro);
  return {
    // chegar: 0 mostra o cômodo e 1, o console. abrir: 0 montado e 1 em camadas.
    chegar: (v) => { metaChegada = v; }, abrir: (v) => { abrirDepois = v; if (!trocando) metaAbertura = v; }, destacar, trocar,
    aproximar: (nome) => { perto = camadas.find((c) => c.nome === nome) ?? null; mexeu = true; },
    // Avisa que o canvas da TV tem uma imagem nova.
    trocarImagem: () => { tvNova = true; },
    enquadrar: () => { mexeu = true; }, apontar,
  };
}
