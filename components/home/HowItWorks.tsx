import { Bot, CalendarCheck, Download, ListChecks, MessageSquareText } from "lucide-react";
import AnimatedCard from "./AnimatedCard";
import SectionBadge from "./SectionBadge";

const steps = [
  { title: "Cuentas tu idea", text: "Ejemplo: “Quiero crear una escuela de danza en mi barrio.”", icon: MessageSquareText },
  { title: "Progresa te hace preguntas", text: "Sobre el problema, la comunidad, los beneficiarios y los recursos.", icon: Bot },
  { title: "La IA organiza la información", text: "Clasifica tu idea y construye diagnóstico, objetivos y actividades.", icon: ListChecks },
  { title: "Se arma el proyecto", text: "Genera cronograma, presupuesto, indicadores, riesgos y aliados.", icon: CalendarCheck },
  { title: "Descargas y ejecutas", text: "Obtienes un documento final para presentar o iniciar tu proyecto.", icon: Download },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Cómo funciona</SectionBadge>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
            De una idea sencilla a un proyecto completo
          </h2>
          <p className="mt-4 text-base leading-8 text-[#555555]">
            Progresa escucha tu idea, te hace preguntas y te ayuda a construir un proyecto paso a paso.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {steps.map((step, index) => (
            <AnimatedCard key={step.title} delay={index * 0.06} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/10">
              <div className="mb-5 flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#FF9500] text-white">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-black text-[#FF9500]">Paso {index + 1}</span>
              </div>
              <h3 className="text-lg font-black text-[#171717]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#555555]">{step.text}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
