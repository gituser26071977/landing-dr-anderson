"use client";

import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function CanNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#FAFAF8]/95 backdrop-blur-md py-3 border-b border-[#F0F2EE]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link
          href="/"
          className="group flex items-center gap-2 text-[#4A7C5C] hover:text-[#2D5A3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            Voltar ao Consultório
          </span>
        </Link>

        <div className="font-heading text-base sm:text-lg tracking-[0.2em] uppercase font-medium text-[#1A1A1A]">
          Cannabis <span className="text-[#2D5A3D]">Medicinal</span>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#habeas-corpus"
            className="inline-flex items-center text-xs tracking-[0.2em] uppercase text-[#2D5A3D] hover:text-[#4A7C5C] font-medium transition-colors group"
          >
            Habeas Corpus
          </a>
          <a
            href="#cta"
            className="inline-flex items-center text-xs tracking-[0.2em] uppercase text-[#2D5A3D] hover:text-[#4A7C5C] font-medium transition-colors"
          >
            Agendar Avaliação
          </a>
        </div>
      </div>
    </nav>
  );
}
