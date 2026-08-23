"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Brain, Moon, HeartPulse, Activity, Cigarette, Pill, Droplet, Heart, Bone, Sparkles } from "lucide-react";

const condicoes = [
  {
    icon: Brain,
    nome: "Ansiedade generalizada",
    evidencia:
      "Estudos (Lumen et Virtus, 2025) mostram modulação do sistema endocanabinoide e receptores serotoninérgicos, com redução da ansiedade e baixo potencial de dependência.",
  },
  {
    icon: Moon,
    nome: "Insônia",
    evidencia:
      "Aproximadamente 66,7% dos pacientes em estudos relatam melhora na qualidade do sono. Promove relaxamento sem efeito hipnótico direto.",
  },
  {
    icon: Activity,
    nome: "Epilepsia",
    evidencia:
      "O FDA aprovou o CBD (Epidiolex) para epilepsias refratárias, incluindo Síndromes de Dravet e Lennox-Gastaut, com redução significativa na frequência de crises.",
  },
  {
    icon: HeartPulse,
    nome: "Dores crônicas",
    evidencia:
      "Ação analgésica com menos efeitos colaterais do que opioides. Pode permitir redução gradual de medicamentos tarja preta sob supervisão médica.",
  },
  {
    icon: Pill,
    nome: "TEPT",
    evidencia:
      "Redução de pesadelos e hipervigilância. Auxilia na regulação emocional e na resposta ao estresse traumático.",
  },
  {
    icon: Cigarette,
    nome: "Cessação do tabagismo",
    evidencia:
      "Estudos de Morgan et al. e Cheeks et al. (2024) relatam redução de até 40% no consumo de cigarros em uma semana.",
  },
  {
    icon: Pill,
    nome: "Dependência química",
    evidencia:
      "Pesquisas da UnB e International Journal of Mental Health and Addiction (2024) mostram redução de fissura e sintomas de abstinência para álcool, crack e opioides.",
  },
  {
    icon: Droplet,
    nome: "Diabetes",
    evidencia:
      "Potencial na regulação metabólica e na redução de inflamação associada à resistência insulínica.",
  },
  {
    icon: Heart,
    nome: "Hipertensão",
    evidencia:
      "Estudo do European Heart Journal (2025) com 70 pacientes: redução média de 4 mmHg na sistólica e 3 mmHg na diastólica após 5 semanas.",
  },
  {
    icon: Bone,
    nome: "Endometriose",
    evidencia:
      "Estudo britânico de 18 meses (63 pacientes) mostrou redução da dor pélvica crônica e de cólicas intensas.",
  },
  {
    icon: Sparkles,
    nome: "Fibromialgia",
    evidencia:
      "Revista Contribuciones (2025): redução da hiperalgesia com menos efeitos colaterais que tratamentos convencionais.",
  },
];

export function CanEvidence() {
  return (
    <section
      id="indicacoes"
      className="py-20 lg:py-32 bg-white"
    >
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
              <span className="text-[#2D5A3D]">tem evidência científica</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed">
              A cannabis medicinal não é indicada para todo tipo de condição,
              e nenhuma das indicações abaixo substitui a avaliação clínica
              individual. Esta lista representa as principais aplicações com
              literatura revisada por pares.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {condicoes.map((item, index) => (
            <ScrollReveal key={index} delay={0.05 + (index % 3) * 0.05}>
              <div className="bg-[#FAFAF8] border border-[#F0F2EE] rounded-2xl p-6 h-full hover:border-[#2D5A3D]/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#2D5A3D]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#2D5A3D]" />
                </div>
                <h3 className="font-heading text-xl text-[#1A1A1A] mb-2">
                  {item.nome}
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  {item.evidencia}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p className="mt-10 text-sm text-[#7A7A7A] italic">
            * Lista não exaustiva. A indicação clínica depende de avaliação
            médica completa do histórico, comorbidades e contexto de cada
            paciente.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}