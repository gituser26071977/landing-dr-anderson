"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { ClipboardCheck, Stethoscope, FileText, RefreshCw } from "lucide-react";

const etapas = [
  {
    icon: ClipboardCheck,
    numero: "01",
    titulo: "Avaliação clínica inicial",
    descricao:
      "Consulta aprofundada: padrão de uso, tempo de evolução, tentativas anteriores, comorbidades, medicações em uso, sono, dor e contexto social. É aqui que se decide se há indicação — ou não.",
    duracao: "60–90 min",
  },
  {
    icon: Stethoscope,
    numero: "02",
    titulo: "Plano terapêutico individualizado",
    descricao:
      "Definição da estratégia completa: o que entra, o que não entra e se o caso pode ser conduzido aqui ou se exige articulação com outros profissionais e com a rede de apoio. Metas realistas para a sua fase.",
    duracao: "Mesmo dia da consulta",
  },
  {
    icon: FileText,
    numero: "03",
    titulo: "Prescrição e documentação",
    descricao:
      "Quando indicado, emissão de receituário controlado, orientação sobre farmácias autorizadas ou processo de importação via ANVISA, e esclarecimento das dúvidas práticas do dia a dia.",
    duracao: "Imediato",
  },
  {
    icon: RefreshCw,
    numero: "04",
    titulo: "Acompanhamento contínuo",
    descricao:
      "Retornos para avaliar resposta, ajustar dose, manejar efeitos e revisitar a estratégia. A recaída, quando acontece, é tratada como dado clínico — não como fracasso.",
    duracao: "15–30 dias após início, depois mensal ou trimestral",
  },
];

export function DQProcess() {
  return (
    <section id="como-funciona" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Como funciona
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Um plano clínico —{" "}
              <span className="text-[#2D5A3D]">não uma receita avulsa</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              Este não é um atendimento de uma consulta só. Dependência
              química se trata com continuidade, e o plano é construído para
              durar.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {etapas.map((etapa, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.08}>
              <div className="relative bg-[#FAFAF8] border border-[#F0F2EE] rounded-2xl p-8 h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#2D5A3D] flex items-center justify-center">
                    <etapa.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-heading text-4xl text-[#C9A962]/40">
                    {etapa.numero}
                  </span>
                </div>
                <h3 className="font-heading text-xl text-[#1A1A1A] mb-3">
                  {etapa.titulo}
                </h3>
                <p className="text-[#4A4A4A] leading-relaxed text-sm mb-4">
                  {etapa.descricao}
                </p>
                <div className="pt-4 border-t border-[#F0F2EE]">
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-[#7A7A7A]">
                    {etapa.duracao}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
