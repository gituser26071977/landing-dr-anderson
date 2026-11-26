import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Stethoscope, Building2, Cpu, Award } from "lucide-react";
import { Footer } from "../sections/Footer";

export const metadata: Metadata = {
  title: "Portfólio Profissional | Dr. Anderson Holzwarth",
  description:
    "Portfólio profissional do Dr. Anderson Holzwarth: medicina, gestão hospitalar e sistemas agênticos — formação, direção hospitalar e produtos de tecnologia.",
};

const saudeAtuacao = [
  "Medicina integrativa com foco em altas habilidades/superdotação (AH/SD), neurodesenvolvimento, trauma e escuta psicanalítica",
  "Saúde mental e psiquiatria clínica",
  "Cannabis medicinal: prescrição, acompanhamento longitudinal e relatórios técnicos",
  "Ultrassonografia: respiratória/pulmonar, abdome, tireoide, próstata, aparelho urinário e Doppler, com procedimentos guiados",
  "Medicina intensiva (Unidade de Terapia Intensiva)",
  "Telemedicina e atendimento clínico",
  "Palestras, cursos e mentorias",
];

const formacao = [
  "Graduação em Medicina",
  "Curso de Formação em Ultrassonografia em Medicina Interna",
  "Pós-graduação em Terapia Intensiva",
  "Pós-graduação em Cannabis Sativa",
  "Pós-graduação em Cannabis Medicinal",
  "Pós-graduação em Altas Habilidades/Superdotação e Neurodivergências",
  "Pós-graduação em Psiquiatria (em andamento)",
  "Cursos ATLS e ACLS",
];

const cargos = [
  { cargo: "Diretor Médico / Diretor Técnico", local: "Hospital Renascença" },
  { cargo: "Diretor Geral", local: "Hospital Geral de Arraial do Cabo" },
  { cargo: "Diretor Geral", local: "Hospital Municipal José Franco" },
  { cargo: "Coordenador do Pronto Socorro", local: "Hospital Regional de Barra de São João" },
  { cargo: "Coordenador da UTI", local: "Hospital Renascença" },
  { cargo: "Coordenador da Residência Médica de Clínica Médica", local: "Hospital de Urgências de Sergipe" },
];

const competencias = [
  "Direção e gestão hospitalar",
  "Gestão de unidades de terapia intensiva",
  "Coordenação e estruturação de programas de residência médica",
  "Implantação de rotinas, protocolos assistenciais e linhas de cuidado",
  "Liderança e formação de equipes multidisciplinares",
];

const techAtuacao = [
  "Concepção, desenvolvimento e operação de plataformas de agentes de inteligência artificial",
  "Automação de fluxos clínicos e administrativos",
  "Integração com sistemas legados e APIs de terceiros",
  "Visão computacional aplicada",
  "Arquitetura de sistemas com dados sensíveis (LGPD)",
];

const produtos = [
  { nome: "Agentes Inteligentes Pro", desc: "plataforma de agentes de IA" },
  { nome: "AIW", desc: "Agentes Inteligentes Workflow" },
  { nome: "AraOS / SIAP", desc: "gestão clínica e prontuário eletrônico" },
  { nome: "USG Pipeline", desc: "geração assistida de laudos de ultrassonografia" },
  { nome: "Plant Tracker (Arapath)", desc: "monitoramento agronômico com IA" },
  { nome: "SGAC", desc: "gestão de associações (Agrobuds)" },
  { nome: "App Lia Experience", desc: "assistente de voz para Android" },
  { nome: "Diagnóstico Relacional", desc: "sistema desenvolvido por mim (produto de Priscila Montagna)" },
  { nome: "OpenMontage", desc: "produção audiovisual assistida" },
];

function SectionTitle({ icon: Icon, kicker, title }: { icon: React.ElementType; kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 text-[#C9A962] uppercase tracking-[0.3em] text-xs mb-3">
        <Icon className="w-4 h-4" />
        <span>{kicker}</span>
      </div>
      <h2 className="font-heading text-3xl md:text-4xl font-light text-white">{title}</h2>
      <div className="mt-5 w-16 h-[2px] bg-[#C9A962]" />
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#C9A962] selection:text-black">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md py-4">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="group flex items-center gap-2 text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium tracking-widest uppercase">Voltar ao site</span>
          </Link>
          <div className="font-heading text-lg tracking-[0.2em] uppercase font-light">
            Portfólio <span className="text-[#C9A962]">·</span> Dr. Anderson
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A962] uppercase tracking-[0.4em] text-xs mb-6">Portfólio Profissional</p>
          <h1 className="font-heading text-5xl md:text-6xl font-light leading-tight mb-6">
            Dr. Anderson<br />Batista Holzwarth
          </h1>
          <p className="text-white/70 text-lg md:text-xl mb-6">
            Medicina &middot; Gestão Hospitalar &middot; Sistemas Agênticos
          </p>
          <p className="text-white/50 max-w-2xl leading-relaxed">
            Mais de 25 anos de atuação em medicina, direção de instituições de saúde e desenvolvimento de
            tecnologia — unindo prática clínica, liderança hospitalar e engenharia de sistemas de
            inteligência artificial.
          </p>
        </div>
      </section>

      {/* EIXO 01 */}
      <section className="py-20 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle icon={Stethoscope} kicker="Eixo 01" title="Medicina e Saúde" />

          <div className="border border-[#C9A962]/40 bg-[#141414] rounded-2xl p-8 mb-12">
            <p className="text-[#C9A962] uppercase tracking-[0.3em] text-[10px] mb-3">Destaque</p>
            <h3 className="font-heading text-2xl text-white mb-3">Ultrassonografia respiratória (pulmonar)</h3>
            <p className="text-white/60 leading-relaxed">
              Área de domínio com curso e mentoria próprios, voltados à formação de profissionais no
              diagnóstico à beira-leito.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Atuação clínica</h4>
              <ul className="space-y-3">
                {saudeAtuacao.map((i) => (
                  <li key={i} className="text-white/70 flex gap-3 leading-relaxed">
                    <span className="text-[#C9A962] mt-1">&bull;</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Formação e titulações</h4>
              <ul className="space-y-3">
                {formacao.map((i) => (
                  <li key={i} className="text-white/70 flex gap-3 leading-relaxed">
                    <span className="text-[#C9A962] mt-1">&bull;</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EIXO 02 */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle icon={Building2} kicker="Eixo 02" title="Gestão e Liderança em Saúde" />

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Direção e coordenação</h4>
              <ul className="space-y-4">
                {cargos.map((c) => (
                  <li key={c.cargo + c.local} className="border-l border-[#C9A962]/30 pl-4">
                    <span className="block text-white font-medium">{c.cargo}</span>
                    <span className="block text-white/50 text-sm">{c.local}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Competências de gestão</h4>
              <ul className="space-y-3">
                {competencias.map((i) => (
                  <li key={i} className="text-white/70 flex gap-3 leading-relaxed">
                    <span className="text-[#C9A962] mt-1">&bull;</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EIXO 03 */}
      <section className="py-20 px-6 bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle icon={Cpu} kicker="Eixo 03" title="Tecnologia e Sistemas Agênticos" />

          <div className="border border-[#C9A962]/40 bg-[#141414] rounded-2xl p-8 mb-12">
            <p className="text-[#C9A962] uppercase tracking-[0.3em] text-[10px] mb-3">Produto em destaque</p>
            <h3 className="font-heading text-2xl text-white mb-3">Visual Smart Flow</h3>
            <p className="text-white/60 leading-relaxed">
              Plataforma de inteligência operacional para clínicas, unindo inteligência artificial e visão
              computacional: check-in sem contato por reconhecimento facial, monitoramento de fluxo em tempo
              real, dashboard operacional, análise preditiva e processamento local (edge), com conformidade
              LGPD.{" "}
              <a href="https://visualsmartflow.com.br" target="_blank" rel="noopener noreferrer" className="text-[#C9A962] hover:underline">
                visualsmartflow.com.br
              </a>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Atuação</h4>
              <ul className="space-y-3 mb-10">
                {techAtuacao.map((i) => (
                  <li key={i} className="text-white/70 flex gap-3 leading-relaxed">
                    <span className="text-[#C9A962] mt-1">&bull;</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Formação técnica</h4>
              <ul className="space-y-3">
                {["Full Stack Python", "Especialização em Cibersegurança"].map((i) => (
                  <li key={i} className="text-white/70 flex gap-3 leading-relaxed">
                    <span className="text-[#C9A962] mt-1">&bull;</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#C9A962] uppercase tracking-[0.25em] text-xs mb-6">Produtos e plataformas</h4>
              <ul className="space-y-3">
                {produtos.map((p) => (
                  <li key={p.nome} className="text-white/70 leading-relaxed">
                    <span className="text-white font-medium">{p.nome}</span>
                    <span className="text-white/45"> — {p.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <Award className="w-6 h-6 text-[#C9A962] mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-light mb-4">Contato</h2>
          <p className="text-white/70 mb-2">Dr. Anderson Batista Holzwarth — CRM 3075/SE</p>
          <p className="text-white/50 text-sm">
            WhatsApp (79) 99670-0373 &middot; anderson@agentesinteligentes.pro &middot; dranderson.aracannabis.com.br
          </p>
        </div>
      </section>

      <Footer dark />
    </main>
  );
}
