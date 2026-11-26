import type { Metadata } from "next";
import { CanNavbar } from "./components/CanNavbar";
import { CanHero } from "./sections/CanHero";
import { CanIntro } from "./sections/CanIntro";
import { CanEvidence } from "./sections/CanEvidence";
import { CanProportions } from "./sections/CanProportions";
import { CanSafety } from "./sections/CanSafety";
import { CanProcess } from "./sections/CanProcess";
import { CanFAQ } from "./sections/CanFAQ";
import { CanHC } from "./sections/CanHC";
import { CanFinalCTA } from "./sections/CanFinalCTA";
import { Footer } from "../sections/Footer";

export const metadata: Metadata = {
  title: "Cannabis Medicinal Baseada em Evidências | Dr. Anderson Holzwarth",
  description:
    "O que é cannabis medicinal, habeas corpus cannabis medicinal, habeas corpus preventivo cultivo, como funciona, indicações com evidência científica, proporções CBD:THC, segurança e como é a consulta para prescrição. Página clínica do Dr. Anderson Holzwarth — CRM-SE.",
  keywords: [
    "cannabis medicinal",
    "cannabis medicinal baseada em evidências",
    "CBD",
    "canabidiol",
    "THC",
    "canabinoides",
    "efeito entourage",
    "cannabis medicinal Brasil",
    "Anvisa cannabis",
    "RDC 660",
    "CBD ansiedade",
    "CBD insônia",
    "cannabis dor crônica",
    "cannabis medicinal criança",
    "prescrição cannabis",
    "médico cannabis medicinal",
    "Dr. Anderson Holzwarth",
    "Aracaju",
    "Sergipe",
  ].join(", "),
  alternates: {
    canonical: "https://dranderson.aracannabis.com.br/cannabis-medicinal",
  },
  openGraph: {
    title: "Cannabis Medicinal Baseada em Evidências | Dr. Anderson Holzwarth",
    description:
      "Página clínica completa sobre cannabis medicinal: evidências, proporções, segurança e como funciona a consulta para prescrição.",
    url: "https://dranderson.aracannabis.com.br/cannabis-medicinal",
    siteName: "Dr. Anderson Holzwarth",
    locale: "pt_BR",
    type: "article",
  },
};

export default function CannabisMedicinalPage() {
  return (
    <main className="min-h-screen">
      <CanNavbar />
      <CanHero />
      <CanIntro />
      <CanEvidence />
      <CanProportions />
      <CanSafety />
      <CanProcess />
      <CanFAQ />
<CanHC />
      <CanFinalCTA />
      <Footer />
    </main>
  );
}