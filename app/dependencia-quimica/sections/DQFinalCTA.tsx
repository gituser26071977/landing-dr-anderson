"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";
import Link from "next/link";
import {
  WHATSAPP_LINK,
  SAMANTHA_WHATSAPP_DISPLAY,
} from "@/lib/constants";

export function DQFinalCTA() {
  return (
    <section
      id="cta"
      className="py-20 lg:py-32 bg-[#2D5A3D] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="absolute top-20 left-10 w-[28rem] h-[28rem] rounded-full bg-[#C9A962] blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-sm font-medium tracking-[0.3em] text-[#C9A962] uppercase mb-6">
            Próximo Passo
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-tight mb-6">
            A avaliação é o primeiro passo para uma{" "}
            <span className="text-[#C9A962]">decisão segura</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto mb-10">
            Se você quer entender se a cannabis medicinal pode fazer parte do
            seu tratamento, comece pela consulta de avaliação. É uma conversa
            clínica aprofundada, sem compromisso e sem julgamento.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#C9A962] hover:bg-[#B8984F] text-[#1A1A1A] px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            Falar com o consultório
          </a>
          <Link
            href="/cannabis-medicinal"
            className="inline-flex items-center justify-center border-2 border-white/30 text-white hover:bg-white hover:text-[#1A1A1A] px-8 py-4 rounded-lg font-medium text-base transition-all duration-300 group"
          >
            Ver a página de cannabis
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto pt-10 border-t border-white/10"
        >
          <div className="flex items-start gap-3 text-left">
            <MapPin className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50 mb-1">
                Presencial
              </div>
              <div className="text-sm text-white/85">
                Horizonte Jardins — Aracaju/SE
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 text-left">
            <MessageCircle className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-white/50 mb-1">
                Online e Telegram
              </div>
              <div className="text-sm text-white/85">
                {SAMANTHA_WHATSAPP_DISPLAY}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
