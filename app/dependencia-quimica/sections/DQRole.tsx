"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Check, X } from "lucide-react";

const naoSubstitui = [
  "A avaliação médica e o diagnóstico",
  "O acompanhamento psicológico e psiquiátrico, quando indicados",
  "Os grupos de apoio e a rede familiar",
  "O manejo de interações medicamentosas e do risco de intoxicação cruzada",
];

export function DQRole() {
  return (
    <section id="o-papel" className="py-20 lg:py-32 bg-[#2D5A3D] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="absolute top-20 left-10 w-[28rem] h-[28rem] rounded-full bg-[#C9A962] blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <ScrollReveal>
              <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#C9A962] uppercase mb-4">
                O papel da ferramenta
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-6">
                O que a cannabis faz — e o que{" "}
                <span className="text-[#C9A962]">ninguém deveria prometer</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-white/85 leading-relaxed mb-6">
                É preciso ser honesto sobre o que a evidência sustenta: o
                efeito mais consistente relatado é sobre{" "}
                <strong className="text-white font-medium">
                  fissura e sintomas de abstinência
                </strong>
                .
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <div className="space-y-3 mb-8">
                {[
                  "Não é \u201ccura da dependência\u201d.",
                  "Não é substituição de um vício por outro.",
                  "Não é tratamento sem acompanhamento.",
                ].map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
                    <span className="text-white/90">{t}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-white/75 leading-relaxed">
                Quando há indicação, os canabinoides — com predomínio de CBD,
                que não é psicoativo — entram como uma peça a mais no plano
                terapêutico. Em formulações com THC, a dose é ajustada para
                efeito terapêutico, nunca recreativo.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <div className="bg-white/[0.07] border border-white/15 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="font-heading text-2xl mb-6 text-[#C9A962]">
                O que a cannabis não substitui
              </h3>
              <ul className="space-y-4">
                {naoSubstitui.map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
                    <span className="text-white/90 leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
