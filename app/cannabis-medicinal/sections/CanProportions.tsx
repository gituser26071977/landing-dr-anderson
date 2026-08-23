"use client";

import { ScrollReveal } from "../../components/ScrollReveal";

const proporcoes = [
  {
    nome: "CBD dominante",
    proporcao: "20:1 · 18:1 · 5:2",
    descricao:
      "Alto teor de CBD e baixíssimo teor de THC. Mínimo ou nenhum efeito psicoativo. Perfil de segurança elevado.",
    indicacoes: [
      "Epilepsia refratária (especialmente infantil)",
      "Ansiedade generalizada",
      "Insônia",
      "Pacientes que precisam evitar THC",
    ],
    cor: "#4A7C5C",
  },
  {
    nome: "Equilibrada — \"Proporção Áurea\"",
    proporcao: "1:1",
    descricao:
      "Igual proporção de CBD e THC. O CBD modula os efeitos psicoativos do THC, maximizando o efeito entourage.",
    indicacoes: [
      "Dor crônica (especialmente neuropática)",
      "Espasticidade (esclerose múltipla)",
      "Dor oncológica",
      "Insônia severa",
    ],
    cor: "#2D5A3D",
    destaque: true,
  },
  {
    nome: "THC dominante",
    proporcao: "2:1 · 3:1 · 20:1",
    descricao:
      "Maior concentração de THC. Requer monitoramento rigoroso e acompanhamento médico próximo.",
    indicacoes: [
      "Dor intensa refratária",
      "Náuseas e vômitos (quimioterapia)",
      "Falta de apetite (caquexia)",
      "Cuidados paliativos",
    ],
    cor: "#7A4F2D",
  },
];

export function CanProportions() {
  return (
    <section
      id="proporcoes"
      className="py-20 lg:py-32 bg-[#2D5A3D] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#C9A962] uppercase mb-4">
              Formulações
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-6">
              Proporções CBD:THC e{" "}
              <span className="text-[#C9A962]">efeito entourage</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-white/80 leading-relaxed">
              Não existe proporção única que sirva para todo paciente. A
              combinação entre CBD e THC, a presença de outros canabinoides
              e o tipo de extrato (full spectrum, broad spectrum ou isolado)
              são definidos caso a caso.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {proporcoes.map((prop, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.08}>
              <div
                className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-8 h-full ${
                  prop.destaque
                    ? "border-[#C9A962]/60 ring-1 ring-[#C9A962]/30"
                    : "border-white/10"
                }`}
              >
                {prop.destaque && (
                  <span className="inline-block text-xs font-medium tracking-[0.2em] text-[#C9A962] uppercase mb-3">
                    Mais prescrita em dor crônica
                  </span>
                )}
                <h3 className="font-heading text-2xl text-white mb-2">
                  {prop.nome}
                </h3>
                <div
                  className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-5"
                  style={{ backgroundColor: `${prop.cor}30`, color: prop.cor === "#7A4F2D" ? "#E0C8A0" : "#C9E2D0" }}
                >
                  CBD:THC {prop.proporcao}
                </div>
                <p className="text-white/70 leading-relaxed mb-6 text-sm">
                  {prop.descricao}
                </p>
                <div className="border-t border-white/10 pt-5">
                  <h4 className="text-xs font-medium tracking-[0.2em] text-white/50 uppercase mb-3">
                    Indicações principais
                  </h4>
                  <ul className="space-y-2">
                    {prop.indicacoes.map((ind, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/85 flex items-start gap-2"
                      >
                        <span className="text-[#C9A962] mt-1.5 flex-shrink-0">
                          •
                        </span>
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-12 lg:mt-16 bg-white/5 border border-white/10 rounded-2xl p-8 lg:p-10">
            <h3 className="font-heading text-2xl text-white mb-4">
              O que é o efeito entourage?
            </h3>
            <p className="text-white/80 leading-relaxed mb-3">
              Canabinoides, terpenos e flavonoides da planta não agem de
              forma isolada — eles trabalham em sinergia. Formulações full
              spectrum (espectro completo) tendem a ser mais eficazes e
              melhor toleradas do que compostos isolados, com a vantagem de
              exigir doses menores de THC para alcançar o mesmo efeito.
            </p>
            <p className="text-sm text-white/50 italic">
              Referência: Christensen et al. (2023) — The Entourage Effect
              in Cannabis Medicinal Products.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}