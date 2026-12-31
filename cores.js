// Versões que só mudam a cor: a montagem é a do console original, com outros plásticos.

/** Kit que troca os plásticos e a tinta das letras. trocas: { cor do original: cor nova }, ou [cor, opacidade] para o plástico transparente. */
export const comCores = (kit, trocas) => {
  const troca = (fazer) => (cor, ...resto) => { const t = trocas[cor]; return Array.isArray(t) ? kit.translucido(...t) : fazer(t ?? cor, ...resto); };
  const letreiro = (pai, texto, alt, cor, ...resto) => kit.letreiro(pai, texto, alt, Array.isArray(trocas[cor]) ? cor : trocas[cor] ?? cor, ...resto);
  // transparente: avisa o controle que as peças de dentro vão aparecer
  return { ...kit, transparente: Object.values(trocas).some(Array.isArray), plastico: troca(kit.plastico), liso: troca(kit.liso), prateado: troca(kit.prateado), letreiro };
};

/** Oficina igual à do original, com outras cores. mudancas: o que essa versão tem de diferente nos textos ou no controle. */
export const outraCor = (original, trocas, mudancas) => ({ ...original, montar: (kit, ...resto) => original.montar(comCores(kit, trocas), ...resto), ...mudancas });
