import type { Metadata } from "next";
import { DQNavbar } from "./components/DQNavbar";
import { DQHero } from "./sections/DQHero";
import { DQIntro } from "./sections/DQIntro";
import { DQEvidence } from "./sections/DQEvidence";
import { DQRole } from "./sections/DQRole";
import { DQProcess } from "./sections/DQProcess";
import { DQWho } from "./sections/DQWho";
import { DQFAQ } from "./sections/DQFAQ";
import { DQFinalCTA } from "./sections/DQFinalCTA";
import { Footer } from "../sections/Footer";

export const metadata: Metadata = {
  title: "Acompanhamento em Dependência Química | Dr. Anderson Holzwarth",
  description:
    "Acompanhamento médico em dependência química (álcool, crack e opioides), com a cannabis medicinal como ferramenta coadjuvante quando há indicação clínica. Como funciona a avaliação, o plano terapêutico e o acompanhamento contínuo. Dr. Anderson Holzwarth — CRM-SE.",
  keywords: [
    "dependência química",
    "tratamento dependência química",
    "CBD dependência química",
    "cannabis medicinal dependência",
    "redução de fissura",
    "sintomas de abstinência",
    "tratamento álcool",
    "tratamento crack",
    "tratamento opioides",
    "medicina canabinoide",
    "médico dependência química Sergipe",
    "Aracaju",
  ].join(", "),
  alternates: {
    canonical:
      "https://dranderson.aracannabis.com.br/dependencia-quimica",
  },
  openGraph: {
    title: "Acompanhamento em Dependência Química | Dr. Anderson Holzwarth",
    description:
      "Acompanhamento médico em dependência química, com a cannabis medicinal como ferramenta coadjuvante quando há indicação clínica.",
    url: "https://dranderson.aracannabis.com.br/dependencia-quimica",
    siteName: "Dr. Anderson Holzwarth",
    locale: "pt_BR",
    type: "article",
  },
};

export default function DependenciaQuimicaPage() {
  return (
    <main className="min-h-screen">
      <DQNavbar />
      <DQHero />
      <DQIntro />
      <DQEvidence />
      <DQRole />
      <DQProcess />
      <DQWho />
      <DQFAQ />
      <DQFinalCTA />
      <Footer />
    </main>
  );
}
