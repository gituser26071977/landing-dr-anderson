"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Hammer, Zap, Trees, Ship, Layers, PencilRuler } from "lucide-react";

const hobbies = [
  { icon: Trees, label: "Cultivo Orgânico" },
  { icon: Ship, label: "Construção Naval" },
  { icon: Hammer, label: "Marcenaria & Serralheria" },
  { icon: Zap, label: "Eletrônica & IoT" },
  { icon: Layers, label: "Design & Impressão 3D" },
  { icon: PencilRuler, label: "Maker Culture" },
];

const obras: { src: string; label: string; destaque?: boolean }[] = [
  { src: "/images/oficina/cuba-madeira.jpg", label: "Mesa de centro — madeira maciça", destaque: true },
  { src: "/images/oficina/barco-01.jpg", label: "Construção naval — casco" },
  { src: "/images/oficina/solda-placa.jpg", label: "Solda" },
  { src: "/images/oficina/suporte-vaso.jpg", label: "Suportes de vaso" },
  { src: "/images/oficina/mesa-rustica.jpg", label: "Mesa rústica" },
  { src: "/images/oficina/tabua-corte.jpg", label: "Tábua de corte" },
  { src: "/images/oficina/bandeja-madeira.jpg", label: "Bandeja em madeira" },
  { src: "/images/oficina/suporte-vinho.jpg", label: "Suporte de vinho" },
  { src: "/images/oficina/prateleira-madeira.jpg", label: "Prateleira" },
  { src: "/images/oficina/degrau-madeira.jpg", label: "Degrau / escada" },
  { src: "/images/oficina/estrutura-01.jpg", label: "Estrutura em madeira" },
  { src: "/images/oficina/estrutura-02.jpg", label: "Estrutura em madeira" },
  { src: "/images/oficina/oficina-barco.jpg", label: "Oficina — moldes do casco" },
  { src: "/images/oficina/barco-02.jpg", label: "Construção naval" },
  { src: "/images/oficina/torno-madeira.jpg", label: "Oficina — torno" },
  { src: "/images/oficina/ferramentas-solda.jpg", label: "Serralheria" },
  { src: "/images/oficina/serralheria-02.jpg", label: "Serralheria — ferramental" },
  { src: "/images/oficina/projeto-barco.jpg", label: "Projeto / planta" },
  { src: "/images/oficina/soldador.jpg", label: "Na oficina" },
];

export function SobreProjects() {
  return (
    <section className="py-32 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <ScrollReveal>
            <span className="text-[#C9A962] text-xs tracking-[0.3em] uppercase block mb-8">Oficina &amp; Criação</span>
            <h2 className="font-heading text-4xl md:text-6xl font-light mb-8">
              Mente inquieta, <span className="text-white/40 italic">mãos ocupadas.</span>
            </h2>
            <p className="text-white/60 leading-relaxed text-lg max-w-2xl mx-auto">
              Fora do consultório e do terminal, a curiosidade toma forma física. Da marcenaria ao design naval, cada projeto é um exercício de solução de problemas e expressão criativa.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {hobbies.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.05} direction="up">
              <div className="p-8 border border-white/5 bg-white/[0.02] flex flex-col items-center justify-center gap-4 hover:border-[#C9A962]/20 transition-all duration-300">
                <item.icon className="w-6 h-6 text-[#C9A962]/60" />
                <span className="text-[10px] tracking-widest uppercase text-white/40 text-center leading-tight">
                  {item.label}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Galeria real — trabalhos da oficina */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[170px] md:auto-rows-[200px] gap-3">
          {obras.map((obra, index) => (
            <ScrollReveal
              key={index}
              delay={(index % 8) * 0.04}
              direction="up"
              className={obra.destaque ? "col-span-2 row-span-2" : ""}
            >
              <figure className="relative w-full h-full overflow-hidden bg-white/5 group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={obra.src}
                  alt={obra.label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <figcaption className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-[10px] tracking-widest uppercase text-[#C9A962]">{obra.label}</span>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
