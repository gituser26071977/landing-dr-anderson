"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, BookOpen, Leaf } from "lucide-react";
import { VITALLIS_WHATSAPP_LINK } from "@/lib/constants";
import Image from "next/image";

export function CanHero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center bg-gradient-to-br from-[#FAFAF8] to-[#F0F2EE] pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-20 right-10 w-[28rem] h-[28rem] rounded-full bg-[#2D5A3D] blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#C9A962] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-xs sm:text-sm font-medium tracking-[0.3em] text-[#4A7C5C] uppercase mb-6">
                Página Clínica · Cannabis Medicinal
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal text-[#1A1A1A] leading-[1.1] tracking-tight mb-8">
                Cannabis medicinal{" "}
                <span className="text-[#2D5A3D]">baseada em evidências</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-[#4A4A4A] leading-relaxed mb-6 max-w-2xl"
            >
              Tratamento sério, individualizado, com prescrição médica.
              Quando clinicamente indicada, a cannabis medicinal pode fazer
              parte de uma estratégia terapêutica — nunca substitui a
              avaliação clínica completa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="grid sm:grid-cols-3 gap-4 mb-10 max-w-2xl"
            >
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#2D5A3D] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#4A4A4A]">
                  Legal no Brasil (Anvisa RDC 660/2022)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#2D5A3D] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#4A4A4A]">
                  Baseado em literatura científica
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Leaf className="w-5 h-5 text-[#2D5A3D] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#4A4A4A]">
                  Não psicoativo em doses terapêuticas
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={VITALLIS_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2D5A3D] hover:bg-[#4A7C5C] text-white px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group flex items-center justify-center"
              >
                Agendar Avaliação
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#o-que-e"
                className="border-2 border-[#2D5A3D] text-[#2D5A3D] hover:bg-[#2D5A3D] hover:text-white px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 flex items-center justify-center"
              >
                Entender a Ciência
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:block lg:col-span-5 relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/Eu_Apenas_Eu.png"
                alt="Dr. Anderson Holzwarth"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D5A3D]/30 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#C9A962]/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#4A7C5C]/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}