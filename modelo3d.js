// Motor 3D: um cômodo com a mesa, a TV e o console ligado nela.
// O console se abre em camadas, gira, e a câmera voa até a peça com defeito. O que está longe do foco fica desfocado.
// Cada console vem de um arquivo da pasta "oficinas"; os cômodos ficam em comodos.js.
import {
  WebGLRenderer, WebGLRenderTarget, DepthTexture, HalfFloatType, Scene, PerspectiveCamera, OrthographicCamera, Group, Mesh, BoxGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3,
  MeshBasicMaterial, MeshStandardMaterial, ShaderMaterial, HemisphereLight, DirectionalLight, PointLight, PMREMGenerator, NeutralToneMapping, PCFShadowMap, CanvasTexture, SRGBColorSpace,
  CustomBlending, SrcAlphaFactor, OneMinusSrcAlphaFactor, OneFactor, ZeroFactor, BackSide, Raycaster, Vector2, Vector3, Box3, Color,
} from "./lib/three.js";
import { criarKit, contato } from "./pecas.js";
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

// Tela de tubo: vidro escuro que reflete a sala, com a animação do jogo acesa por trás.
function telaDeTubo(map) {
  const m = new MeshStandardMaterial({ color: "#07080a", roughness: .16, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 1.15 });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `
      vec2 pt = vEmissiveMapUv * vec2(160., 120.), larg = fwidth(pt), meio = floor(pt + .5);
      meio += clamp((pt - meio) / max(larg, vec2(1e-4)), -.5, .5);
      vec3 luzTela = texture2D(emissiveMap, meio / vec2(160., 120.)).rgb;
      luzTela *= mix(1., .8 + .28 * sin(fract(pt.y) * 3.14159), 1. - smoothstep(.25, .6, larg.y));
      vec2 beira = vEmissiveMapUv * 2. - 1.;
      totalEmissiveRadiance *= luzTela * (1.06 - .34 * dot(beira, beira) * .5);`);
  };
  return m;
}

const VERTICE = "varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const DISTANCIA = `uniform sampler2D prof; uniform float perto, longe, foco, faixa, folga;
  float dist(vec2 p) { float z = texture2D(prof, p).x; return perto * longe / (longe - z * (longe - perto)); }
  float borrao(vec2 p, float console) { return smoothstep(0., 1., (dist(p) - foco - console * folga) / faixa); }`;

// Os materiais do cômodo gravam alfa zero, para a lente saber o que é cenário e o que é console.
const marcarCenario = (m) => Object.assign(m, m.transparent
  ? { blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor }
  : { blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: ZeroFactor });

/** Fotografa a cena e desfoca o que está atrás do foco, como a lente de uma câmera. */
function criarLente(renderer) {
  const tela = new Scene(), camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1), folha = new Mesh(new PlaneGeometry(2, 2));
  folha.frustumCulled = false; tela.add(folha);
  const comuns = { cor: { value: null }, prof: { value: null }, perto: { value: 1 }, longe: { value: 200 }, foco: { value: 40 }, faixa: { value: 20 }, folga: { value: 0 } };
  const desfoque = new ShaderMaterial({
    uniforms: { ...comuns, passo: { value: new Vector2() } }, depthTest: false, depthWrite: false, vertexShader: VERTICE,
    fragmentShader: `varying vec2 u; uniform sampler2D cor; uniform vec2 passo; ${DISTANCIA}
      void main() {
        vec4 meio = texture2D(cor, u); float c0 = borrao(u, meio.a), peso = 1.; vec3 soma = meio.rgb;
        if (c0 > .01) for (int i = 1; i < 44; i++) {
          float r = sqrt(float(i) / 44.) * c0, a = float(i) * 2.39996; vec2 p = u + vec2(cos(a), sin(a)) * r * passo;
          vec4 s = texture2D(cor, p); float m = smoothstep(r - .14, r + .02, borrao(p, s.a));
          soma += min(s.rgb, vec3(3.)) * m; peso += m;
        }
        gl_FragColor = vec4(soma / peso, c0);
      }`,
  });
  const revelar = new ShaderMaterial({
    uniforms: { ...comuns, borrado: { value: null }, passo: { value: new Vector2() }, sombra: { value: .5 }, luz: { value: 1 } }, depthTest: false, depthWrite: false, vertexShader: VERTICE,
    fragmentShader: `varying vec2 u; uniform sampler2D cor, borrado; uniform vec2 passo; uniform float sombra, luz; ${DISTANCIA}
      void main() {
        vec4 b = (texture2D(borrado, u + passo * vec2(.7, .3)) + texture2D(borrado, u + passo * vec2(-.3, .7)) + texture2D(borrado, u - passo * vec2(.7, .3)) + texture2D(borrado, u + passo * vec2(.3, -.7))) / 4., n = texture2D(cor, u); float c = borrao(u, n.a);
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
      revelar.uniforms.passo.value.set(2 / w, 2 / h);
    },
    fotografar(cena, olho, { foco, faixa, folga, raio, sombra, luz }) {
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

/**
 * montar(kit) cria as peças do console e devolve as medidas do enquadramento:
 * largo e alto (console montado), abre (altura extra ao desmontar), centro e sobe (altura do olhar), piso (base apoiada na mesa),
 * saida (tomada do cabo da TV, atrás) e porta (tomada do controle, na frente).
 * comodo(kit, tela) monta o ambiente e devolve as luzes, a vista e o caminho dos cabos.
 * tv: canvas com a animação do jogo. painel(): largura, em pixels, coberta pelo texto à direita.
 * etiqueta: jogo impresso no cartucho, quando não é o jogo principal do console.
 * etiquetas: lista onde entram os nomes das camadas. letreiro: aviso que aponta para a peça escolhida.
 */
export function criarModelo(canvas, { montar, comodo }, { tv, aoTocar, aoEscolher, etiquetas, letreiro, etiqueta, painel = () => 0 }) {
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
  const kitSala = criarKit(ambiente), sala = comodo(kitSala, telaDeTubo(imagemTv));
  kitSala.fundir();
  cena.background = new Color(sala.fundo ?? "#1a1510");
  cena.environment = reflexos(renderer, sala.reflexo);
  cena.environmentIntensity = sala.reflexo?.forca ?? .42;
  cena.add(new HemisphereLight(...sala.ceu));
  const sol = new DirectionalLight(sala.sol.cor, sala.sol.forca), solDe = new Vector3(...sala.sol.de);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = sala.sol.suave ?? 3.5; sol.shadow.bias = -.0004; sol.shadow.normalBias = .04;
  Object.assign(sol.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 70 });
  sol.shadow.camera.updateProjectionMatrix();
  sol.position.copy(solDe); cena.add(sol, sol.target);
  (sala.pontos ?? []).forEach(([cor, forca, x, y, z, alcance]) => { const p = new PointLight(cor, forca, alcance, 1.7); p.position.set(x, y, z); cena.add(p); });
  // A TV ilumina a mesa com a cor média da imagem.
  const brilhoTv = new PointLight("#ffffff", 0, 34, 1.5), corMedia = criarMedia();
  brilhoTv.position.set(...sala.tv.frente); cena.add(brilhoTv);

  // ---------- Console ----------
  const modelo = new Group(); cena.add(modelo);
  const kit = criarKit(modelo), medidas = montar(kit, etiqueta), { camadas, alvos } = kit;
  kit.fundir();

  const mancha = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: contato(), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  mancha.rotation.x = -Math.PI / 2; mancha.position.y = .012; mancha.scale.set(medidas.piso[0] * 1.5, medidas.piso[1] * 1.5, 1);
  const pe = new Group(); pe.add(mancha); cena.add(pe);

  // Cantos de cada camada, para a etiqueta saber onde a peça está na tela.
  camadas.forEach((c) => {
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

  // ---------- Cabos ----------
  // Saem do console, contornam o que estiver no caminho e chegam ao destino. Quando o console abre, soltam da tomada.
  const eixo = new Vector3(0, 1, 0), contorno = Math.hypot(...medidas.piso) / 2 + .7;
  const cabos = [[sala.cabo, medidas.saida], [sala.controle, medidas.porta]].filter(([c, tomada]) => c && tomada).map(([c, tomada]) => {
    const fio = new Mesh(new PlaneGeometry(), kitSala.plastico(c.cor ?? "#1d1c20", .55, .05)), plugue = new Group();
    kitSala.caixa(plugue, .62, .42, .9, kitSala.plastico(c.plugue ?? "#26252a", .5), 0, -.21, .3, null, .1);
    kitSala.tubo(plugue, .16, .7, kitSala.plastico(c.plugue ?? "#26252a", .5), 0, 0, .6).rotation.x = Math.PI / 2;
    fio.castShadow = fio.receiveShadow = true; cena.add(fio, plugue);
    return { ...c, tomada: new Vector3(...tomada), lado: Math.sign(tomada[2]), fio, plugue, raio: c.raio ?? .17, chave: "" };
  });
  kitSala.materiais().forEach(marcarCenario); marcarCenario(mancha.material);
  function passarCabos() {
    cabos.forEach((c) => {
      const chave = `${modelo.rotation.y.toFixed(3)},${abertura.toFixed(3)}`;
      if (c.chave === chave) return;
      c.chave = chave;
      const fora = new Vector3(0, 0, c.lado).applyAxisAngle(eixo, modelo.rotation.y), solta = suave(.02, .3, abertura);
      const p0 = c.tomada.clone().applyAxisAngle(eixo, modelo.rotation.y).addScaledVector(fora, solta * 3); p0.y = mais(c.tomada.y, .22, solta);
      c.plugue.position.copy(p0); c.plugue.rotation.y = Math.atan2(fora.x, fora.z);
      const y = c.raio + .02, p1 = p0.clone().addScaledVector(fora, 1.5), p2 = p0.clone().addScaledVector(fora, 2.7); p1.y = mais(p0.y, y, .35); p2.y = y;
      const [ax, , az] = c.caminho[0], raio = Math.max(contorno, Math.hypot(p2.x, p2.z)), de = Math.atan2(p2.z, p2.x);
      let volta = Math.atan2(az, ax) - de; volta -= Math.round(volta / (2 * Math.PI)) * 2 * Math.PI;
      const n = Math.floor(Math.abs(volta) / .7), arco = Array.from({ length: n }, (_, i) => { const a = de + volta * (i + 1) / (n + 1), r = mais(raio, Math.hypot(ax, az), (i + 1) / (n + 1)); return new Vector3(Math.cos(a) * r, y, Math.sin(a) * r); });
      const pontos = [p0.clone().addScaledVector(fora, 1.1), p1, p2, ...arco, ...c.caminho.map((q) => new Vector3(...q))];
      c.fio.geometry.dispose();
      c.fio.geometry = new TubeGeometry(new CatmullRomCurve3(pontos, false, "centripetal"), 130, c.raio, 8);
    });
  }

  // ---------- Movimento ----------
  // chegada: 0 mostra o cômodo, 1 está diante do console. abertura: 0 montado, 1 em camadas. voo: 1 está perto de uma peça.
  let giro = medidas.giro ?? -.42, abertura = 0, metaAbertura = 0, chegada = 0, metaChegada = 0, voo = 0, perto = null, destaque = null, tingido = false, teto = Infinity;
  let mexeu = true, tvNova = true, arrasto = null, brilho = .22, largura = 0, altura = 0, antes = 0, visivel = true, qualidade = 1, lentos = 0, acesa = false, ajuste = true;
  const alvo = { x: 0, y: 0, z: 0, d: 20, elev: .52, raio: 5 }, LARANJA = new Color("#ff8a00"), foco = new Vector3(), caixaPeca = new Box3(), ponto = new Vector3();
  const parado = matchMedia("(prefers-reduced-motion: reduce)");

  function ajustar() {
    largura = canvas.clientWidth; altura = canvas.clientHeight;
    if (!largura || !altura) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, largura * altura > 7e5 ? 1.5 : 2) * qualidade);
    renderer.setSize(largura, altura, false);
    const t = renderer.getDrawingBufferSize(new Vector2()); lente.tamanho(t.x, t.y);
    camera.aspect = largura / altura;
    mexeu = true;
  }
  // Mudar o tamanho apaga o desenho. Por isso o ajuste espera o próximo quadro, que já desenha de novo.
  new ResizeObserver(() => { ajuste = true; }).observe(canvas);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);

  function posicionar() {
    // A base fica na mesa e as outras camadas sobem.
    modelo.rotation.y = giro + (parado.matches ? 0 : .3 * abertura); pe.rotation.y = modelo.rotation.y;
    modelo.position.y = -Math.min(...camadas.map((c) => c.y + c.sobe * abertura));
    const sem = Math.sin(modelo.rotation.y), cos = Math.cos(modelo.rotation.y), y0 = modelo.position.y;
    // A camada escolhida vem para a mão: chega perto da câmera e o resto fica desfocado atrás.
    // Quando uma peça é escolhida, as camadas que estão por cima dela sobem e saem de cena.
    camadas.forEach((c) => {
      const m = suave(0, 1, c.mao), frente = c.frente * abertura;
      c.g.position.set(-15 * sem * m, c.y + c.sobe * abertura + (13 - c.y - c.sobe - y0) * m + c.fora * 18, frente + 15 * cos * m);
      c.g.visible = c.fora < .97;
    });
    const meia = Math.tan((camera.fov * Math.PI) / 360), coberto = painel(), livre = Math.max(.35, (largura - coberto) / altura), cabe = (alto, largo) => Math.max(alto / 2 / meia, largo / 2 / (meia * livre));
    const v = sala.vista, perna = suave(0, 1, chegada), longe = { x: v.x, y: v.y, z: v.z, d: cabe(v.alto, v.largo), elev: v.elev };
    const console = { x: 0, y: medidas.centro + (medidas.sobe * abertura) + y0, z: 0, d: cabe(medidas.alto + medidas.abre * abertura, medidas.largo) + 3, elev: mais(.4, .5, abertura) };
    const base = Object.fromEntries(Object.keys(longe).map((k) => [k, mais(longe[k], console[k], perna)]));
    if (destaque) {
      modelo.updateMatrixWorld(true);
      caixaPeca.makeEmpty();
      alvos.forEach((m) => { if (m.userData.peca === destaque) caixaPeca.expandByObject(m); });
      caixaPeca.getCenter(foco);
      // Peça pequena é vista mais de perto; conjunto espalhado, de mais longe.
      const raio = caixaPeca.getSize(ponto).length() / 2;
      Object.assign(alvo, { x: foco.x, y: foco.y, z: foco.z, d: Math.min(console.d * .62, Math.max(console.d * .25, (raio + .9) / (meia * Math.min(1, livre)))), elev: .62, raio: raio + 1.5 });
    } else if (perto) {
      // Camada deitada é vista mais de cima; o cartucho em pé, de frente.
      const { meio, tamanho: t, g } = perto, mx = meio.x + g.position.x, mz = meio.z + g.position.z, emPe = t.y > t.z * 1.4, e = emPe ? .2 : .86;
      const vista = (emPe ? t.y : t.y * Math.cos(e) + (Math.abs(t.x * sem) + Math.abs(t.z * cos)) * Math.sin(e)) * .5 + .3;
      Object.assign(alvo, { x: mx * cos + mz * sem, y: meio.y + g.position.y + y0, z: mz * cos - mx * sem, d: Math.max(vista / meia, ((Math.abs(t.x * cos) + Math.abs(t.z * sem)) * .5 + .3) / (meia * livre)) + t.z * .25, elev: e, raio: Math.hypot(t.x, t.z) / 2 + .5 });
    }
    const f = suave(0, 1, voo), r = Object.fromEntries(Object.keys(base).map((k) => [k, mais(base[k], alvo[k], f)]));
    camera.position.set(r.x, r.y + Math.sin(r.elev) * r.d, r.z + Math.cos(r.elev) * r.d);
    camera.lookAt(r.x, r.y, r.z);
    // O texto cobre a direita; as etiquetas pedem um pouco de espaço à esquerda.
    const folga = -(largura - coberto) * (largura < 520 ? .1 : .055) * abertura * (1 - f);
    camera.setViewOffset(largura, altura, coberto / 2 + folga, 0, largura, altura);
    // Na sala tudo fica nítido até a TV. Perto do console, o fundo desfoca logo atrás dele.
    foto.foco = r.d + mais(mais(v.nitido ?? 16, 1, perna), alvo.raio, f); foto.faixa = mais(mais(18, 11, perna), 9, f); foto.folga = 7 * perna * (1 - f);
    foto.raio = mais(mais(.006, .017, perna), .026, f); foto.sombra = mais(.55, .8, perna);
    const luzY = r.y * perna;
    sol.target.position.set(0, luzY, mais(-3, r.z, perna)); sol.position.copy(solDe).add(sol.target.position);
    renderer.shadowMap.needsUpdate = true;
    passarCabos();
  }
  const foto = { foco: 40, faixa: 20, folga: 0, raio: .01, sombra: .5, luz: 0 };

  // O letreiro fica no alto, com um traço até a peça com defeito ou só com o nome da camada vista de perto.
  function apontar() {
    const forca = destaque || perto ? suave(.6, 1, voo) : 0;
    letreiro.style.opacity = forca; letreiro.style.visibility = forca ? "visible" : "hidden";
    if (!forca) return;
    const livre = largura - painel(), w = letreiro.offsetWidth, h = letreiro.offsetHeight, topo = letreiro.offsetTop, traco = letreiro.lastElementChild;
    if (destaque) ponto.set(foco.x, caixaPeca.max.y, foco.z).project(camera); else ponto.set(0, 0, 0);
    const x = (ponto.x + 1) / 2 * largura, y = (1 - ponto.y) / 2 * altura, esq = Math.max(12, Math.min(livre - w - 12, x - w * .5));
    // No fim da página o rodapé empurra a cena para cima: o letreiro desce junto para continuar na tela, sem passar da peça.
    const espaco = Math.max(0, y - topo - h), desce = Math.min(Math.max(0, -canvas.getBoundingClientRect().top), destaque ? Math.max(0, espaco - 14) : altura - topo - h);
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
    camera.updateMatrixWorld(); modelo.updateMatrixWorld(true);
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

  // tinta: cor que a peça ganha (plástico amarelado). tira: parte que some para a peça de dentro aparecer.
  function destacar(peca, { tinta, tira } = {}) {
    destaque = peca; tingido = !!tinta;
    const donas = camadas.filter((c) => { let tem = false; c.g.traverse((m) => { tem ||= !!peca && m.userData.peca === peca; }); return tem; });
    alvos.forEach((m) => { m.visible = !tira || m.userData.peca !== tira; });
    teto = donas.length ? Math.max(...donas.map((c) => c.y + c.sobe)) : Infinity;
    kit.materiais().forEach((m) => {
      const { cor, brilho: emite, forca } = m.userData, dela = m.userData.peca === peca, some = !!peca && !dela;
      // As outras peças escurecem para a escolhida aparecer.
      m.color.copy(cor).multiplyScalar(some ? .4 : 1); m.emissive.copy(emite); m.emissiveIntensity = some ? 0 : forca;
      // tinta muda a cor da peça (plástico amarelado); sem ela, a peça brilha em laranja.
      if (peca && dela) { if (tinta) m.color.set(tinta); else m.emissive.copy(LARANJA); }
    });
    mexeu = true;
  }

  // Aproxima um valor da meta com a mesma velocidade em telas rápidas e lentas.
  const seguir = (v, meta, vel, dt) => { if (v === meta) return v; mexeu = true; const n = parado.matches ? meta : v + (meta - v) * (1 - Math.exp(-dt * vel)); return Math.abs(meta - n) < .0008 ? meta : n; };

  function acenderTv() {
    imagemTv.needsUpdate = true;
    const [r, g, b] = corMedia(tv);
    brilhoTv.color.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace); brilhoTv.intensity = sala.tv.brilho ?? 120;
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    const dt = Math.min(.1, (agora - antes) / 1000); antes = agora;
    if (!visivel) return;
    if (ajuste) { ajuste = false; ajustar(); }
    if (!largura) return;
    chegada = seguir(chegada, metaChegada, 4, dt); abertura = seguir(abertura, metaAbertura, 7, dt); voo = seguir(voo, destaque || perto ? 1 : 0, 4.5, dt);
    camadas.forEach((c) => { c.mao = seguir(c.mao, c === perto ? 1 : 0, 5, dt); c.fora = seguir(c.fora, c.y + c.sobe > teto ? 1 : 0, 5, dt); });
    const pulsa = destaque && !tingido;
    if (pulsa && !parado.matches) { brilho = .2 + Math.sin(agora / 420) * .16; tvNova = true; }
    foto.luz = parado.matches ? 1 : Math.min(1, foto.luz + dt * 1.4); // a sala acende aos poucos
    if (!mexeu && !tvNova && foto.luz === 1 && acesa) return;
    acesa = foto.luz === 1;
    if (pulsa) kit.materiais().forEach((m) => { if (m.userData.peca === destaque) m.emissiveIntensity = brilho; });
    if (mexeu) posicionar();
    mexeu = tvNova = false;
    acenderTv();
    lente.fotografar(cena, camera, foto);
    etiquetar();
    // Aparelho lento: desenha com menos pixels para o movimento continuar leve.
    lentos = dt > .06 ? lentos + 1 : Math.max(0, lentos - 1);
    if (lentos > 20 && qualidade > .55) { qualidade *= .8; lentos = 0; ajuste = true; }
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
    const peca = raio.intersectObjects(destaque ? alvos : modelo.children, true)[0]?.object.userData.peca;
    if (peca) aoTocar(peca);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); girar(e.key === "ArrowLeft" ? -.2 : .2); }
  });

  requestAnimationFrame(quadro);
  return {
    // chegar: 0 mostra o cômodo e 1, o console. abrir: 0 montado e 1 em camadas.
    chegar: (v) => { metaChegada = v; }, abrir: (v) => { metaAbertura = v; }, destacar,
    aproximar: (nome) => { perto = camadas.find((c) => c.nome === nome) ?? null; mexeu = true; },
    // Avisa que o canvas da TV tem uma imagem nova.
    trocarImagem: () => { tvNova = true; },
    enquadrar: () => { mexeu = true; }, apontar,
  };
}
