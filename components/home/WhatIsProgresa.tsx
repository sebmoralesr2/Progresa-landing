import { Brain, ClipboardCheck, MessagesSquare } from "lucide-react";
import AnimatedCard from "./AnimatedCard";
import SectionBadge from "./SectionBadge";

const cards = [
  {
    icon: MessagesSquare,
    title: "Entiende tu idea",
    text: "Escribes lo que quieres hacer por tu comunidad en tus propias palabras.",
  },
  {
    icon: Brain,
    title: "Te guía paso a paso",
    text: "Progresa te hace preguntas sencillas para construir diagnóstico, objetivos, actividades y presupuesto.",
  },
  {
    icon: ClipboardCheck,
    title: "Te entrega un proyecto",
    text: "Al final recibes una propuesta estructurada para presentar y mejorar.",
  },
];

export default function WhatIsProgresa() {
  return (
    <section className="bg-[#FEFADC] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <SectionBadge>Qué es Progresa</SectionBadge>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              ¿Qué es Progresa?
            </h2>
          </div>
          <p className="text-base leading-8 text-[#555555] sm:text-lg">
            Progresa es un asistente virtual que conversa contigo, entiende tu
            idea y te ayuda a convertirla en un proyecto social organizado,
            claro y listo para presentar.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <AnimatedCard key={card.title} delay={index * 0.08} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/10">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#FFC800]/30 text-[#FF9500]">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-black text-[#171717]">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#555555]">{card.text}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
