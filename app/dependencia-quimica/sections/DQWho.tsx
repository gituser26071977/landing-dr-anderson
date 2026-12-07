"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { CheckCircle2, AlertTriangle } from "lucide-react";

const perfis = [
  "Adultos com dependência de álcool, crack ou opioides, em acompanhamento",
  "Pessoas que já tentaram tratamentos anteriores e não se mantiveram",
  "Casos em que a fissura e os sintomas de abstinência são o maior obstáculo",
  "Quem está disposto a seguir um plano com retornos regulares",
];

const cuidados = [
  "Abstinência de álcool com risco de complicação — exige manejo próprio e, muitas vezes, suporte hospitalar",
  "Histórico de transtornos psicóticos ou esquizofrenia",
  "Uso de medicações com interação relevante (naltrexona, dissulfiram, metadona, buprenorfina, entre outras)",
  "Gestação e amamentação",
  "Dependência química ativa sem vínculo de acompanhamento — exige avaliação especializada antes de qualquer prescrição",
  "Menores de idade — avaliação caso a caso, com o responsável",
];

export function DQWho() {
  return (
    <section id="para-quem" className="py-20 lg:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Honestidade clínica
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight">
              Para quem é — e para quem{" "}
              <span className="text-[#2D5A3D]">não é</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <ScrollReveal delay={0.15}>
            <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8 h-full">
              <h3 className="font-heading text-2xl text-[#1A1A1A] mb-6">
                Perfil que pode se beneficiar
              </h3>
              <ul className="space-y-4">
                {perfis.map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2D5A3D] flex-shrink-0 mt-0.5" />
                    <span className="text-[#4A4A4A] leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8 h-full">
              <h3 className="font-heading text-2xl text-[#1A1A1A] mb-6">
                Situações que exigem cuidado redobrado
              </h3>
              <ul className="space-y-4">
                {cuidados.map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
                    <span className="text-[#4A4A4A] leading-relaxed">{t}</span>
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
