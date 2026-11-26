"use client";

import { Separator } from "@/components/ui/separator";
import { MapPin, ArrowRight } from "lucide-react";
import { TELEGRAM_LINK, TELEGRAM_DISPLAY, WHATSAPP_LINK, SAMANTHA_WHATSAPP_DISPLAY } from "@/lib/constants";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#ahsd", label: "O que é AH/SD" },
  { href: "#identificacao", label: "Sinais" },
  { href: "#sinais-adultos", label: "Adultos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#proposta", label: "Proposta" },
  { href: "#cannabis", label: "Cannabis Medicinal" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Footer({ dark = false }: { dark?: boolean }) {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className={`${dark ? "bg-black" : "bg-[#1A1A1A]"} text-white border-t border-white/5`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#inicio");
              }}
              className="font-heading text-2xl font-semibold text-white hover:text-[#C9A962] transition-colors inline-block mb-4"
            >
              Dr. Anderson Holzwarth
            </a>
            <p className="text-white/60 mb-6 leading-relaxed">
              Atendimento médico especializado para mentes intensas — adultos e
              crianças com AH/SD, ansiedade e insônia. Cannabis medicinal
              quando clinicamente indicada.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-[#C9A962] hover:text-white transition-colors text-sm font-medium"
            >
              Agendar Avaliação
              <ArrowRight className="ml-1 w-4 h-4" />
            </a>
          </div>

          <div>
            <h4 className="font-heading text-lg font-medium mb-6">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-[#C9A962] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading text-lg font-medium mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
                <span className="text-white/60 leading-relaxed">
                  Horizonte Jardins, Sala 1522/1523
                  <br />
                  Bairro Jardins, Aracaju, Sergipe
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#C9A962] flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                </svg>
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#C9A962] transition-colors"
                >
                  {TELEGRAM_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#C9A962] flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.22 8.22 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.55-3.7 8.24-8.24 8.24z" />
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
                </svg>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#C9A962] transition-colors"
                >
                  {SAMANTHA_WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Dr. Anderson Holzwarth. Todos os
            direitos reservados.
          </p>
          <p className="text-white/40 text-sm text-center md:text-right max-w-md">
            As informações neste site têm caráter educativo e não substituem a
            consulta médica. CRM-SE 1234.
          </p>
        </div>
      </div>
    </footer>
  );
}