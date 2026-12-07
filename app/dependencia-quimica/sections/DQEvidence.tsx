"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { FlaskConical, Wine, Pill, Cigarette } from "lucide-react";

const evidencias = [
  {
    icon: FlaskConical,
    nome: "Dependência de crack",
    evidencia:
      "Pesquisa conduzida no Brasil (UnB) e publicada no International Journal of Mental Health and Addiction (2024) mostrou o CBD como seguro e tolerável em usuários de crack, com desempenho melhor na redução do uso e na autoavaliação de saúde.",
  },
  {
    icon: Wine,
    nome: "Dependência de álcool",
    evidencia:
      "Estudos apontam redução de fissura e de sintomas de abstinência com o uso de canabinoides como coadjuvantes, em pacientes acompanhados — nunca como tratamento isolado.",
  },
  {
    icon: Pill,
    nome: "Dependência de opioides",
    evidencia:
      "A literatura internacional investiga o CBD no manejo da fissura e dos sintomas de abstinência, incluindo o contexto do uso prolongado de analgésicos opioides.",
  },
  {
    icon: Cigarette,
    nome: "Cessação do tabagismo",
    evidencia:
      "Estudos de Morgan et al. e Cheeks et al. (2024) relatam redução de até 40% no consumo de cigarros em uma semana, com diminuição dos sintomas físicos da abstinência.",
  },
];

export function DQEvidence() {
  return (
    <section id="evidencia" className="py-20 lg:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Indicações com evidência
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Onde a cannabis medicinal{" "}
              <span className="text-[#2D5A3D]">tem evidência</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              Nenhuma das indicações abaixo substitui a avaliação clínica
              individual, e nenhuma representa promessa de resultado. São as
              aplicações com literatura publicada e revisada por pares.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {evidencias.map((item, index) => (
            <ScrollReveal key={index} delay={0.05 + (index % 2) * 0.05}>
              <div className="bg-white border border-[#F0F2EE] rounded-2xl p-7 h-full hover:border-[#2D5A3D]/30 transition-colors">
                <div className="w-11 h-11 rounded-lg bg-[#2D5A3D]/10 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-[#2D5A3D]" />
                </div>
                <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">
                  {item.nome}
                </h3>
                <p className="text-[15px] text-[#4A4A4A] leading-relaxed">
                  {item.evidencia}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p className="text-sm text-[#7A7A7A] leading-relaxed mt-10 max-w-3xl">
            * Lista não exaustiva. A indicação clínica depende de avaliação
            médica completa do histórico, das comorbidades e do contexto de
            cada paciente.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
