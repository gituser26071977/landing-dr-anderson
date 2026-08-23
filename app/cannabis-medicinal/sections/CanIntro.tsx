"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Leaf, Brain, Droplet, Sparkles } from "lucide-react";

const pilares = [
  {
    icon: Brain,
    titulo: "Sistema endocanabinoide",
    texto:
      "O corpo humano possui um sistema de receptores (CB1 e CB2) que regula humor, sono, dor, apetite e resposta imunológica. Os canabinoides da planta interagem com esse sistema.",
  },
  {
    icon: Droplet,
    titulo: "CBD e THC",
    texto:
      "O CBD (canabidiol) é o principal composto não psicoativo, com perfil de segurança favorável. O THC (tetrahidrocanabinol) tem ação analgésica potente e é usado em proporções controladas.",
  },
  {
    icon: Sparkles,
    titulo: "Efeito entourage",
    texto:
      "Canabinoides, terpenos e flavonoides trabalham em sinergia. Formulações full spectrum tendem a ser mais eficazes e melhor toleradas do que compostos isolados.",
  },
  {
    icon: Leaf,
    titulo: "Dose terapêutica, não recreativa",
    texto:
      "O objetivo é o alívio de sintomas em doses terapêuticas — nunca a intoxicação. Tratamento sério não tem nada a ver com uso recreativo.",
  },
];

export function CanIntro() {
  return (
    <section
      id="o-que-e"
      className="py-20 lg:py-32 bg-[#FAFAF8] border-y border-[#F0F2EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              O que é
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Não é "barato". É{" "}
              <span className="text-[#2D5A3D]">medicina</span>.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed mb-4">
              A cannabis medicinal utiliza canabinoides — principalmente o
              CBD — em doses terapêuticas para tratar condições específicas.
              É regulamentada pela Anvisa desde 2022 (RDC n.º 660) e
              reconhecida pela OMS como substância segura quando prescrita
              adequadamente.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              O tratamento é sempre individualizado: a proporção entre CBD e
              THC, a dose e a formulação variam conforme a condição, o
              histórico e a resposta de cada paciente. O que funciona para
              um paciente pode não funcionar para outro.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {pilares.map((pilar, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.05}>
              <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-[#2D5A3D]/10 flex items-center justify-center mb-5">
                  <pilar.icon className="w-6 h-6 text-[#2D5A3D]" />
                </div>
                <h3 className="font-heading text-2xl text-[#1A1A1A] mb-3">
                  {pilar.titulo}
                </h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  {pilar.texto}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}