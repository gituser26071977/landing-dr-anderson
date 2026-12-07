"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faq = [
  {
    pergunta: "Cannabis trata dependência química?",
    resposta:
      "Os estudos mostram redução de fissura e de sintomas de abstinência com o uso de canabinoides como coadjuvantes, em pacientes acompanhados. Não há evidência que sustente a cannabis como cura isolada da dependência. Quem promete isso está vendendo, não tratando.",
  },
  {
    pergunta: "Vou trocar uma dependência por outra?",
    resposta:
      "O CBD não é psicoativo e não apresenta potencial de abuso relevante. Formulações com THC são usadas em doses terapêuticas, com acompanhamento e titulação. O objetivo é reduzir o dano e sustentar a abstinência — não substituir uma substância por outra.",
  },
  {
    pergunta: "Preciso estar em abstinência para começar?",
    resposta:
      "Não. O momento de procurar ajuda não é o momento ideal — é o momento possível. O plano é ajustado à sua fase, inclusive em uso ativo. Há situações, porém, que exigem avaliação especializada prévia antes de qualquer prescrição.",
  },
  {
    pergunta: "Isso substitui o grupo de apoio ou a psicologia?",
    resposta:
      "Não. A dependência tem uma dimensão comportamental e social que o medicamento não alcança. A cannabis é uma peça do plano — a rede de apoio é o que sustenta o resto.",
  },
  {
    pergunta: "Vou precisar tomar para sempre?",
    resposta:
      "Não existe regra única. O plano prevê reavaliação periódica e ajuste, inclusive retirada, conforme a resposta clínica ao longo do tempo.",
  },
  {
    pergunta: "Como funciona o atendimento?",
    resposta:
      "Presencial em Aracaju/SE (Horizonte Jardins) ou por telemedicina, com a mesma profundidade de avaliação. O passo inicial é a consulta de avaliação.",
  },
];

export function DQFAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Perguntas Frequentes
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Dúvidas comuns sobre{" "}
              <span className="text-[#2D5A3D]">o acompanhamento</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              Respostas baseadas em evidências. Para uma avaliação
              individualizada, converse diretamente com o consultório.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3}>
          <Accordion className="w-full">
            {faq.map((item, index) => (
              <AccordionItem
                key={index}
                value={`dq-${index}`}
                className="border-b border-[#E5E7E0] bg-[#FAFAF8] px-6 first:rounded-t-2xl last:rounded-b-2xl"
              >
                <AccordionTrigger className="text-left font-heading text-lg text-[#1A1A1A] hover:text-[#2D5A3D] hover:no-underline py-6 transition-colors">
                  {item.pergunta}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A4A4A] leading-relaxed pb-6 text-base">
                  {item.resposta}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
