"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lightbulb, Map, MessageCircle, Palette, Sparkles, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const chips = [
  "Cultura",
  "Educación",
  "Medioambiente",
  "Deporte",
  "Tecnología",
  "Emprendimiento",
  "Salud mental",
  "Inclusión social",
];

const chatMessages = [
  { from: "Progresa", text: "Hola. Cuéntame tu idea con tus palabras." },
  { from: "Tú", text: "Quiero crear talleres de fotografía para jóvenes de mi barrio." },
  { from: "Progresa", text: "Gran punto de partida. Veo cultura, educación e inclusión social." },
];

export default function Hero() {
  const [visibleMessages, setVisibleMessages] = useState(1);
  const [isTyping, setIsTyping] = useState(true);
  const conversation = useMemo(() => chatMessages, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (isTyping) {
        setIsTyping(false);
        return;
      }
      setVisibleMessages((current) => {
        if (current >= conversation.length) {
          setIsTyping(true);
          return 1;
        }
        setIsTyping(true);
        return current + 1;
      });
    }, isTyping ? 1000 : 2100);
    return () => window.clearTimeout(timer);
  }, [conversation.length, isTyping]);

  const displayedMessages = conversation.slice(0, visibleMessages);

  return (
    <section id="inicio" className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute left-0 top-10 h-32 w-32 rounded-full bg-[#FFC800]/35 blur-3xl" />
      <div className="absolute bottom-12 right-0 h-40 w-40 rounded-full bg-[#FF9500]/14 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <motion.div whileHover={{ y: -2, scale: 1.02 }} className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-black text-[#FF9500] shadow-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            IA para jóvenes que quieren actuar
          </motion.div>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] text-[#171717] sm:text-5xl lg:text-6xl">
            Convierte tu idea en un proyecto que transforme tu comunidad
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#555555] sm:text-lg">
            Progresa es un chatbot con inteligencia artificial que guía a jóvenes paso a paso para crear proyectos sociales, culturales, ambientales, educativos o tecnológicos listos para ejecutar.
          </p>
          <p className="mt-4 max-w-2xl text-base font-bold leading-7 text-[#171717]">
            No necesitas ser experto. Solo necesitas una idea y ganas de transformar tu comunidad.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/chat" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9500] px-6 py-4 text-sm font-black text-white shadow-xl shadow-[#FF9500]/20 transition hover:-translate-y-0.5 hover:bg-[#FFC800] hover:text-[#171717]">
              Iniciar mi proyecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="#como-funciona" className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-6 py-4 text-sm font-black text-[#FF9500] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FFC800]/18">
              Ver cómo funciona
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {chips.map((chip, index) => (
              <motion.span key={chip} animate={{ y: [0, index % 2 === 0 ? -4 : 4, 0] }} transition={{ duration: 3.5, delay: index * 0.12, repeat: Infinity }} whileHover={{ y: -3, scale: 1.04 }} className="rounded-full bg-white px-3 py-2 text-xs font-black text-[#FF9500] shadow-sm ring-1 ring-black/10">
                {chip}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="relative">
          <div className="mb-3 flex justify-end">
            <motion.div animate={{ rotate: [2, -1, 2], y: [0, -3, 0] }} transition={{ duration: 4, repeat: Infinity }} className="rounded-lg border border-black/10 bg-[#FF9500] px-4 py-3 text-sm font-black text-white shadow-lg">
              Proyecto listo
            </motion.div>
          </div>
          <motion.div whileHover={{ y: -4 }} className="rounded-lg border border-black/10 bg-white p-4 shadow-2xl shadow-[#FF9500]/12 sm:p-5">
            <div className="mb-4 flex items-center justify-between rounded-lg bg-[#FFC800]/18 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#FF9500] text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-black text-[#171717]">Progresa</p>
                  <p className="text-xs font-semibold text-[#5F5F5F]">Asistente de proyectos</p>
                </div>
              </div>
              <span className="rounded-full bg-[#FFC800] px-3 py-1 text-xs font-black text-[#171717]">Online</span>
            </div>
            <div className="grid gap-3">
              <AnimatePresence mode="popLayout">
                {displayedMessages.map((message) => (
                  <motion.div key={`${message.from}-${message.text}`} layout initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-6 shadow-sm ring-1 ring-black/5 ${message.from === "Tú" ? "ml-auto bg-[#FF9500] text-white" : "bg-[#FFC800]/18 text-[#171717]"}`}>
                    <p className="mb-1 text-xs font-black opacity-75">{message.from}</p>
                    {message.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {isTyping ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex w-fit items-center gap-1 rounded-lg bg-[#FFC800]/18 px-4 py-3 ring-1 ring-black/5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF9500]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF9500] [animation-delay:120ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF9500] [animation-delay:240ms]" />
                </motion.div>
              ) : null}
            </div>
          </motion.div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Lightbulb, title: "Idea clara", text: "Ordena lo que tienes en mente.", className: "bg-white text-[#171717]" },
              { icon: Map, title: "Impacto local", text: "Piensa en tu barrio o comunidad.", className: "bg-[#FF9500] text-white" },
            ].map((item) => (
              <motion.div key={item.title} whileHover={{ y: -4, scale: 1.01 }} className={`rounded-lg p-4 shadow-sm ring-1 ring-black/10 ${item.className}`}>
                <div className="flex items-center gap-3">
                  <item.icon className="h-6 w-6 text-[#FFC800]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-black">{item.title}</p>
                    <p className="mt-1 text-xs font-semibold opacity-75">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: Users, value: "14-28", label: "años" },
              { icon: Lightbulb, value: "1 idea", label: "para iniciar" },
              { icon: Palette, value: "IA", label: "paso a paso" },
            ].map((item) => (
              <motion.div key={item.label} whileHover={{ y: -4, scale: 1.02 }} className="rounded-lg bg-white px-3 py-4 text-center shadow-sm ring-1 ring-black/10">
                <item.icon className="mx-auto h-5 w-5 text-[#FF9500]" aria-hidden="true" />
                <p className="mt-2 text-sm font-black text-[#171717]">{item.value}</p>
                <p className="text-xs font-semibold text-[#5F5F5F]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
