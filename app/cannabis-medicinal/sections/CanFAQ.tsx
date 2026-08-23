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
    pergunta: "A cannabis medicinal faz dar 'barato'?",
    resposta:
      "Não. Os tratamentos utilizam canabinoides em doses terapêuticas, com predomínio de CBD — que é não psicoativo. Mesmo formulações com THC são ajustadas em doses que promovem alívio de sintomas sem efeito de intoxicação. O objetivo é terapêutico, nunca recreativo.",
  },
  {
    pergunta: "É legal usar cannabis medicinal no Brasil?",
    resposta:
      "Sim. Desde 2022, a Anvisa regulamentou o acesso por meio da RDC n.º 660. Após avaliação médica e prescrição, o paciente pode adquirir produtos importados (com autorização da Anvisa) ou manipulados em farmácias autorizadas em todo o território nacional.",
  },
  {
    pergunta: "Quanto tempo leva para fazer efeito?",
    resposta:
      "Varia conforme a condição, o tipo de produto e a individualidade de cada paciente. Alguns relatam melhora em dias, outros precisam de algumas semanas para ajuste de dose e titulação. O acompanhamento médico contínuo é essencial para avaliar resposta e fazer os ajustes necessários.",
  },
  {
    pergunta: "Posso parar meus outros medicamentos?",
    resposta:
      "Nunca pare medicamentos prescritos sem orientação médica. A cannabis medicinal pode, em alguns casos, permitir a redução gradual de outras medicações — mas isso sempre sob supervisão médica e com reavaliações periódicas.",
  },
  {
    pergunta: "Cannabis medicinal vicia?",
    resposta:
      "A OMS reconhece o CBD como substância segura e não adictiva. Formulações com THC, quando usadas em doses terapêuticas e com acompanhamento médico, apresentam baixo potencial de dependência. O uso recreativo é outra questão — o uso medicinal segue protocolos clínicos.",
  },
  {
    pergunta: "Posso dirigir durante o tratamento?",
    resposta:
      "Formulações com predominância de CBD geralmente não afetam a capacidade de dirigir. Formulações com THC em doses mais altas podem causar sonolência ou alteração de percepção — nesses casos, recomenda-se evitar dirigir até estabilização da dose. Cada caso é avaliado individualmente.",
  },
  {
    pergunta: "Por que não usar só CBD?",
    resposta:
      "O CBD isolado é excelente para várias condições, mas pesquisas mostram que a combinação com THC pode potencializar efeitos analgésicos — o chamado efeito entourage. Para dores mais intensas ou espasticidade, a associação geralmente funciona melhor. A escolha depende da avaliação clínica.",
  },
  {
    pergunta: "Crianças podem usar cannabis medicinal?",
    resposta:
      "Sim, em casos específicos e com indicação rigorosa. O CBD é aprovado (Epidiolex) para epilepsias refratárias infantis como Dravet e Lennox-Gastaut. O uso pediátrico sempre envolve acompanhamento médico próximo e orientação detalhada aos pais.",
  },
];

export function CanFAQ() {
  return (
    <section id="faq-cannabis" className="py-20 lg:py-32 bg-[#FAFAF8]">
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
              <span className="text-[#2D5A3D]">cannabis medicinal</span>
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
                value={`can-${index}`}
                className="border-b border-[#E5E7E0] bg-white px-6 first:rounded-t-2xl last:rounded-b-2xl"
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