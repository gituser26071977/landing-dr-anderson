"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Leaf, Bike, ShieldCheck, Heart } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Vegetarianismo Ético",
    description: "Há quase 30 anos, uma escolha baseada em respeito e consciência, muito antes de se tornar tendência."
  },
  {
    icon: Bike,
    title: "Transporte Sustentável",
    description: "Mais de 10 anos de prática real e diária. A sustentabilidade não é um conceito, é um modal de vida."
  },
  {
    icon: ShieldCheck,
    title: "Coerência Prática",
    description: "A crença de que a saúde individual é indissociável da saúde do ecossistema onde vivemos."
  }
];

const scooters: { src: string; label: string; destaque?: boolean }[] = [
  { src: "/images/sustentabilidade/scooter-praia.jpg", label: "Mobilidade elétrica — uso diário", destaque: true },
  { src: "/images/sustentabilidade/scooter-recarga.jpg", label: "Recarga — energia na tomada" },
  { src: "/images/sustentabilidade/scooter-garagem.jpg", label: "Carregando no dia a dia" },
  { src: "/images/sustentabilidade/scooter-800w.jpg", label: "A máquina em casa" },
  { src: "/images/sustentabilidade/scooter-oficina-externa.jpg", label: "Trabalho no quintal — sem combustível" },
];

const pratos: { src: string; label: string; destaque?: boolean }[] = [
  { src: "/images/vegetariano/prato-02.jpg", label: "Prato do dia — sem carne há décadas", destaque: true },
  { src: "/images/vegetariano/prato-01.jpg", label: "Arroz, tofu e legumes" },
  { src: "/images/vegetariano/prato-03.jpg", label: "Feijão, arroz e sementes" },
  { src: "/images/vegetariano/quinoa-manga.jpg", label: "Quinoa com manga" },
  { src: "/images/vegetariano/massa-cogumelos.jpg", label: "Massa com cogumelos" },
  { src: "/images/vegetariano/massa-tomate.jpg", label: "Massa ao molho de tomate e manjericão" },
  { src: "/images/vegetariano/curry-espinafre.jpg", label: "Curry de espinafre com pão" },
];

function Galeria({ itens }: { itens: { src: string; label: string; destaque?: boolean }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[170px] md:auto-rows-[200px] gap-3">
      {itens.map((obra, index) => (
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
  );
}

export function SobrePhilosophy() {
  return (
    <section className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 order-2 md:order-1">
            <div className="grid gap-8">
              {pillars.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 rounded-px">
                    <div className="flex items-center gap-4 mb-4">
                      <item.icon className="w-6 h-6 text-[#C9A962]" />
                      <h3 className="text-xl font-medium">{item.title}</h3>
                    </div>
                    <p className="text-white/40 leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="flex-1 order-1 md:order-2">
            <ScrollReveal direction="right">
              <span className="text-[#C9A962] text-xs tracking-[0.3em] uppercase block mb-8">Ética & Sustentabilidade</span>
              <h2 className="font-heading text-4xl md:text-5xl font-light mb-8">
                Valores que <br />
                <span className="italic text-white/40">moldam a existência.</span>
              </h2>
              <p className="text-white/60 leading-relaxed text-lg mb-8">
                A sustentabilidade e a ética não são apenas temas de estudo, mas pilares que sustentam cada decisão do dia a dia. Ser vegetariano há três décadas e adotar o transporte sustentável há mais de dez anos são reflexos de um compromisso real com o futuro.
              </p>
              <div className="flex items-center gap-2 text-[#C9A962]/60 italic text-sm">
                 <Heart className="w-4 h-4 fill-current" />
                 <span>Prática real, coerência inegociável.</span>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Galeria — Mobilidade elétrica */}
        <div className="mt-24">
          <ScrollReveal>
            <span className="text-[#C9A962] text-xs tracking-[0.3em] uppercase block mb-4">Mobilidade elétrica</span>
            <h3 className="font-heading text-2xl md:text-3xl font-light mb-8">
              Dez anos de dois pneus, <span className="text-white/40 italic">zero combustível.</span>
            </h3>
          </ScrollReveal>
          <Galeria itens={scooters} />
        </div>

        {/* Galeria — Cozinha vegetariana */}
        <div className="mt-20">
          <ScrollReveal>
            <span className="text-[#C9A962] text-xs tracking-[0.3em] uppercase block mb-4">Cozinha vegetariana</span>
            <h3 className="font-heading text-2xl md:text-3xl font-light mb-8">
              Há quase três décadas <span className="text-white/40 italic">sem carne no prato.</span>
            </h3>
          </ScrollReveal>
          <Galeria itens={pratos} />
        </div>
      </div>
    </section>
  );
}
