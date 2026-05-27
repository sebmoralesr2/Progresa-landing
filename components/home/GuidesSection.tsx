import Link from "next/link";
import { ArrowRight, BadgeDollarSign, Compass, Handshake, Presentation, Target, UsersRound } from "lucide-react";
import AnimatedCard from "./AnimatedCard";
import SectionBadge from "./SectionBadge";

const guides = [
  { title: "Cómo identificar el problema de tu comunidad", desc: "Aprende a observar causas, efectos y necesidades reales.", href: "/guias/problema", icon: Compass },
  { title: "Cómo definir beneficiarios", desc: "Delimita quién participa, quién se beneficia y por qué.", href: "/guias/beneficiarios", icon: UsersRound },
  { title: "Cómo crear objetivos claros", desc: "Convierte una intención amplia en metas concretas.", href: "/guias/objetivos", icon: Target },
  { title: "Cómo hacer un presupuesto básico", desc: "Ordena materiales, servicios, aportes y costos principales.", href: "/guias/presupuesto", icon: BadgeDollarSign },
  { title: "Cómo buscar aliados", desc: "Identifica instituciones, líderes y redes que pueden apoyar.", href: "/guias/aliados", icon: Handshake },
  { title: "Cómo presentar tu proyecto", desc: "Prepara una explicación corta, clara y convincente.", href: "/guias/presentacion", icon: Presentation },
];

export default function GuidesSection() {
  return (
    <section id="guias" className="bg-white pt-28 sm:pt-32 lg:pt-40">
      <div className="bg-[#FEFADC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <SectionBadge>Guías y recursos</SectionBadge>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
              Aprende a formular mejores proyectos
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide, index) => (
              <AnimatedCard key={guide.href} delay={index * 0.05} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/10">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#FFC800]/30 text-[#FF9500]">
                  <guide.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-black text-[#171717]">{guide.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#555555]">{guide.desc}</p>
                <Link href={guide.href} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#FF9500] transition hover:text-[#171717]">
                  Leer guía <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
