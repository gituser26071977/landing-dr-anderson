"use client";

import { ScrollReveal } from "../../components/ScrollReveal";
import { Scale, FileCheck2, Gavel, Shield, BookOpen, HeartPulse, ArrowRight, GraduationCap, Sprout, Stethoscope, FolderOpen } from "lucide-react";
import { VITALLIS_WHATSAPP_LINK } from "@/lib/constants";

const passos = [
  {
    icon: Stethoscope,
    titulo: "Prescrição médica detalhada",
    texto:
      "O paciente deve possuir uma prescrição médica detalhada com diagnóstico, condição de saúde e justificativa clínica para o uso da cannabis medicinal. É a base de todo o processo.",
  },
  {
    icon: FolderOpen,
    titulo: "Documentação complementar",
    texto:
      "Reúna laudos, exames (sangue, tomografias, ressonâncias) e histórico de tratamentos anteriores com detalhamento de eficácia ou ineficácia. Toda a evidência clínica fortalece o pedido.",
  },
  {
    icon: Gavel,
    titulo: "Assessoria jurídica",
    texto:
      "Consulte um advogado especializado em direito à saúde e cannabis medicinal. Ele orientará sobre o processo legal e preparará a petição de habeas corpus preventivo com base na documentação médica.",
  },
  {
    icon: GraduationCap,
    titulo: "Capacitação para o cultivo",
    texto:
      "Participe de cursos de formação em técnicas de cultivo de cannabis: escolha da variedade, nutrição, irrigação, iluminação, pragas. Aprenda também métodos seguros de extração de óleo.",
  },
  {
    icon: Sprout,
    titulo: "Laudo agronômico detalhado",
    texto:
      "Um engenheiro agrônomo especializado elabora o laudo: quantificação de plantas necessárias (baseada na prescrição), tipos de cannabis adequados, metodologia de cultivo, local, equipamentos e práticas de segurança.",
  },
  {
    icon: FileCheck2,
    titulo: "Preparação do pedido legal",
    texto:
      "A petição é fundamentada no direito à saúde, dignidade humana e na legislação vigente. Todos os documentos médicos e legais são anexados: prescrição, laudos, exames e histórico de tratamentos.",
  },
  {
    icon: Shield,
    titulo: "Apresentação do pedido",
    texto:
      "O pedido de HC preventivo é apresentado ao tribunal competente com petição, documentação médica, certificados de formação e laudo agronômico. Aguarda-se a decisão judicial, que pode incluir audiências.",
  },
];

export function CanHC() {
  return (
    <section
      id="habeas-corpus"
      className="py-20 lg:py-32 bg-[#FAFAF8] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-40 left-0 w-80 h-80 rounded-full bg-[#2D5A3D] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-sm font-medium tracking-[0.2em] text-[#4A7C5C] uppercase mb-4">
              Proteção Legal
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Habeas Corpus Preventivo para{" "}
              <span className="text-[#2D5A3D]">cultivo domiciliar</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed max-w-3xl mx-auto">
              A cannabis importada ou de farmácia tem custo elevado e nem sempre está
              disponível. O cultivo doméstico é a alternativa mais acessível para
              muitos pacientes — e a Justiça brasileira tem garantido esse direito
              através do Habeas Corpus Preventivo.
            </p>
          </ScrollReveal>
        </div>

        {/* Two columns: o que é + base legal */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <ScrollReveal delay={0.15}>
            <div className="bg-white border border-[#F0F2EE] rounded-2xl p-8 h-full">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#2D5A3D]/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#2D5A3D]" />
                </div>
                <h3 className="font-heading text-2xl text-[#1A1A1A]">
                  O que é Habeas Corpus Preventivo
                </h3>
              </div>
              <p className="text-[#4A4A4A] leading-relaxed mb-5">
                O Habeas Corpus Preventivo é um instrumento jurídico que protege o
                paciente de sofrer prisão ou persecução penal por cultivar cannabis
                para uso medicinal próprio. Não é autorização genérica — é uma
                <strong className="text-[#1A1A1A]">decisão judicial individual</strong>,
                baseada na prescrição médica e no direito à saúde.
              </p>
              <p className="text-[#4A4A4A] leading-relaxed">
                O STF firmou jurisprudência reconhecendo que o paciente com prescrição
                médica não pode ser tratado como criminoso quando cultiva cannabis para
                seu tratamento (ADPF 242, REsp 122.209, entre outros precedentes).
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="bg-[#2D5A3D]/5 border border-[#2D5A3D]/20 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#2D5A3D]/15 flex items-center justify-center">
                  <Scale className="w-6 h-6 text-[#2D5A3D]" />
                </div>
                <h3 className="font-heading text-2xl text-[#1A1A1A]">
                  Por que é necessário
                </h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-[#4A4A4A] leading-relaxed">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 bg-[#2D5A3D]" />
                  <span>
                    <strong>Produtos importados são caros</strong> — frascos de CBD
                    podem custar R$ 600-R$ 2.000/mês, inviáveis para tratamento contínuo
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[#4A4A4A] leading-relaxed">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 bg-[#2D5A3D]" />
                  <span>
                    <strong>A lei não criminaliza o usuário</strong> — a Lei 11.343/2006
                    diferencia uso de tráfico, e o STF em 2024 descriminalizou o porte
                    para consumo pessoal
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[#4A4A4A] leading-relaxed">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 bg-[#2D5A3D]" />
                  <span>
                    <strong>Previsibilidade e segurança jurídica</strong> — o HC garante
                    que você não será incomodado pela polícia ou pelo sistema de justiça
                    enquanto cultiva seu tratamento
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[#4A4A4A] leading-relaxed">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2 bg-[#2D5A3D]" />
                  <span>
                    <strong>Direito à saúde prevalece</strong> — o direito ao tratamento
                    médico adequado está protegido pela Constituição (art. 196)
                  </span>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <ScrollReveal>
            <h3 className="font-heading text-3xl sm:text-4xl font-normal text-[#1A1A1A] leading-tight mb-6">
              Como funciona o{" "}
              <span className="text-[#2D5A3D]">processo</span>
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-lg text-[#4A4A4A] leading-relaxed max-w-3xl mx-auto">
              O caminho é multidisciplinar: une medicina, documentação, direito,
              capacitação e engenharia agronômica em 7 etapas:
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12">
          {passos.map((passo, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.08}>
              <div className="bg-white border border-[#F0F2EE] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-[#2D5A3D] text-white flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#2D5A3D]/10 flex items-center justify-center">
                    <passo.icon className="w-5 h-5 text-[#2D5A3D]" />
                  </div>
                </div>
                <h4 className="font-heading text-lg font-medium text-[#1A1A1A] mb-2">
                  {passo.titulo}
                </h4>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  {passo.texto}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal delay={0.3}>
            <div className="bg-gradient-to-r from-[#2D5A3D]/5 to-transparent border border-[#2D5A3D]/20 rounded-2xl p-8">
              <p className="text-lg text-[#4A4A4A] leading-relaxed mb-6 max-w-2xl mx-auto">
                <strong className="text-[#1A1A1A]">Importante:</strong> o Habeas Corpus
                é um processo jurídico conduzido por advogado especializado. O consultório
                fornece toda a documentação médica necessária (prescrição, relatório
                clínico, evolução do tratamento) para embasar seu pedido. Temos
                <strong className="text-[#1A1A1A]">advogados parceiros</strong> para
                indicar. Não atuamos na área jurídica nem agronômica, mas trabalhamos
                em conjunto com profissionais do direito e da agronomia para garantir
                sua segurança legal.
              </p>
              <a
                href={VITALLIS_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#2D5A3D] hover:bg-[#4A7C5C] text-white px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
              >
                Quero saber mais
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
