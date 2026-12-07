"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Activity, RefreshCw, Users } from "lucide-react";

const pontos = [
  {
    icon: Activity,
    titulo: "A fissura tem base neuroquímica",
    texto:
      "A urgência que aparece antes de qualquer decisão consciente não é fraqueza de caráter — é um fenômeno neuroquímico. Tratar isso com discurso moral não funciona.",
  },
  {
    icon: RefreshCw,
    titulo: "O que falha é a continuidade",
    texto:
      "Muitos tratamentos não falham por falta de medicamento, e sim por falta de acompanhamento. Recair não é o fim do tratamento: é o curso esperado da doença e vira dado clínico.",
  },
  {
    icon: Users,
    titulo: "O caso é olhado por inteiro",
    texto:
      "Padrão de uso, tempo de evolução, comorbidades e o que existe em volta — sono, ansiedade, dor crônica, trabalho, família. E o que já foi tentado antes.",
  },
];

export function DQIntro() {
  return (
    <section id="o-que-muda" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
                O ponto de partida
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
                Por que isso não é{" "}
                <span className="text-[#2D5A3D]">falta de vontade</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-[#4A4A4A] leading-relaxed mb-6">
                A dependência química é uma condição crônica, com base
                neurobiológica, e não uma falha de caráter. É por isso que o
                tratamento também não é uma questão de força de vontade: ele
                precisa de método, de continuidade e de acompanhamento.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="text-lg text-[#4A4A4A] leading-relaxed">
                O trabalho começa por entender o seu caso por inteiro — sem
                julgamento e sem pressa. A partir daí, define-se o que faz
                sentido para a sua fase, e o que ainda não faz.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 grid gap-5">
            {pontos.map((p, i) => (
              <ScrollReveal key={i} delay={0.1 + i * 0.08}>
                <div className="bg-[#FAFAF8] border border-[#F0F2EE] rounded-2xl p-7">
                  <div className="flex items-start gap-5">
                    <div className="w-11 h-11 rounded-xl bg-[#2D5A3D]/10 flex items-center justify-center flex-shrink-0">
                      <p.icon className="w-5 h-5 text-[#2D5A3D]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-[#1A1A1A] mb-2">
                        {p.titulo}
                      </h3>
                      <p className="text-[#4A4A4A] leading-relaxed text-[15px]">
                        {p.texto}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
