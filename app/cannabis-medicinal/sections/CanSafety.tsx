"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { ShieldCheck, AlertTriangle, Pill, Scale, FileCheck2 } from "lucide-react";

const perfis = [
  {
    icon: ShieldCheck,
    titulo: "Perfil de paciente que pode se beneficiar",
    itens: [
      "Adultos e crianças com ansiedade persistente ou generalizada",
      "Pacientes com insônia crônica ou sono não reparador",
      "Casos de dor crônica (neuropática, fibromialgia, endometriose)",
      "Epilepsia refratária e condições neurológicas específicas",
      "Pacientes com TEPT sob supervisão especializada",
      "Situações de cuidados paliativos e adjuvância oncológica",
    ],
  },
  {
    icon: AlertTriangle,
    titulo: "Situações que exigem cautela",
    itens: [
      "Histórico de transtornos psiquiátricos graves (psicose, esquizofrenia)",
      "Dependência química — requer avaliação especializada e plano terapêutico individualizado",
      "Necessidade de dirigir ou operar máquinas com frequência",
      "Idosos (maior sensibilidade a efeitos adversos)",
      "Gestantes e lactantes — uso geralmente contraindicado",
      "Uso concomitante com algumas medicações (interações)",
    ],
  },
];

const efeitosColaterais = [
  "Sonolência leve (especialmente no início)",
  "Boca seca",
  "Tontura em ajustes de dose",
  "Alterações discretas de humor",
  "Fadiga transitória",
];

export function CanSafety() {
  return (
    <section id="seguranca" className="py-20 lg:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Segurança
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Para quem é, para quem{" "}
              <span className="text-[#2D5A3D]">não é</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              A cannabis medicinal tem perfil de segurança favorável quando
              bem indicada e acompanhada. Isso não significa que serve para
              todo mundo — algumas situações exigem cautela ou são
              contraindicadas.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {perfis.map((perfil, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.1}>
              <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8 h-full">
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      index === 0
                        ? "bg-[#2D5A3D]/10"
                        : "bg-amber-50"
                    }`}
                  >
                    <perfil.icon
                      className={`w-6 h-6 ${
                        index === 0 ? "text-[#2D5A3D]" : "text-amber-700"
                      }`}
                    />
                  </div>
                  <h3 className="font-heading text-xl text-[#1A1A1A] leading-tight">
                    {perfil.titulo}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {perfil.itens.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[#4A4A4A] text-sm leading-relaxed"
                    >
                      <span
                        className={`flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 ${
                          index === 0 ? "bg-[#2D5A3D]" : "bg-amber-700"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <ScrollReveal delay={0.2}>
            <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-5">
                <Pill className="w-6 h-6 text-[#2D5A3D]" />
                <h3 className="font-heading text-xl text-[#1A1A1A]">
                  Efeitos colaterais possíveis
                </h3>
              </div>
              <ul className="space-y-2">
                {efeitosColaterais.map((efeito, i) => (
                  <li
                    key={i}
                    className="text-sm text-[#4A4A4A] flex items-start gap-3"
                  >
                    <span className="text-[#2D5A3D] mt-0.5">•</span>
                    <span>{efeito}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-[#7A7A7A] italic">
                A maioria dos efeitos é leve e reversível com ajuste de dose.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="bg-[#2D5A3D] text-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-5">
                <Scale className="w-6 h-6 text-[#C9A962]" />
                <h3 className="font-heading text-xl text-white">
                  Aspectos legais
                </h3>
              </div>
              <p className="text-white/85 leading-relaxed text-sm mb-4">
                A cannabis medicinal é{" "}
                <strong className="text-white">
                  legal no Brasil desde 2022
                </strong>
                , regulamentada pela Anvisa (RDC n.º 660). O paciente recebe
                prescrição médica e pode adquirir produtos importados
                (ANVISA) ou manipulados em farmácias autorizadas.
              </p>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <FileCheck2 className="w-4 h-4" />
                <span>
                  Documentação e receituário são fornecidos pelo consultório.
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}