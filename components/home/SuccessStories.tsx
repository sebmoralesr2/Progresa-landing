"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionBadge from "./SectionBadge";
import StoryCard from "./StoryCard";

const stories = [
  {
    name: "Valentina",
    age: "17 años",
    city: "Cartagena",
    project: "Ritmo de Barrio",
    type: "Cultura",
    description:
      "Valentina quería crear talleres de danza para niñas y adolescentes de su comunidad. Con Progresa organizó su idea, actividades, cronograma y aliados.",
    result: "40 jóvenes vinculadas y una muestra cultural final.",
    imageSrc: "/categorias/cultura.webp",
  },
  {
    name: "Miguel",
    age: "20 años",
    city: "Sincelejo",
    project: "EcoParche",
    type: "Medioambiente",
    description:
      "Miguel soñaba con recuperar un parque abandonado. Progresa lo ayudó a formular limpieza, reciclaje, murales y jornadas comunitarias.",
    result: "1 parque recuperado y 120 personas impactadas.",
    imageSrc: "/categorias/medioambiente.webp",
  },
  {
    name: "Sara",
    age: "22 años",
    city: "Barranquilla",
    project: "Código Joven",
    type: "Tecnología",
    description:
      "Sara quería enseñar programación básica a jóvenes de su barrio. Progresa ordenó la idea como un proyecto educativo y tecnológico.",
    result: "25 jóvenes formados en habilidades digitales.",
    imageSrc: "/categorias/tecnologia.webp",
  },
  {
    name: "Andrés",
    age: "18 años",
    city: "Montería",
    project: "Cancha Viva",
    type: "Deporte",
    description:
      "Andrés quería organizar torneos deportivos para mejorar la convivencia juvenil, con actividades, presupuesto e indicadores claros.",
    result: "8 equipos juveniles participantes.",
    imageSrc: "/categorias/deporte.webp",
  },
  {
    name: "Laura",
    age: "19 años",
    city: "Santa Marta",
    project: "Voces del Mar",
    type: "Salud mental",
    description:
      "Laura propuso círculos de escucha para jóvenes cuidadores y líderes escolares, con una ruta de bienestar emocional.",
    result: "5 círculos activos y 60 jóvenes acompañados.",
    imageSrc: "/categorias/salud-mental.webp",
  },
  {
    name: "Nicolás",
    age: "24 años",
    city: "Riohacha",
    project: "Aula Abierta",
    type: "Inclusión social",
    description:
      "Nicolás diseñó espacios accesibles para que jóvenes diversos participaran en actividades comunitarias y formación ciudadana.",
    result: "35 jóvenes vinculados durante 10 semanas.",
    imageSrc: "/categorias/inclusion-social.webp",
  },
];

export default function SuccessStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="historias" ref={sectionRef} className="relative h-[520vh] bg-white">
      <div className="sticky top-[66px] flex h-[calc(100vh-66px)] flex-col overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <SectionBadge>Historias</SectionBadge>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
                Historias que podrían empezar con una idea
              </h2>
            </div>
            <p className="text-base leading-8 text-[#555555]">
              Historia inspirada en situaciones reales de liderazgo juvenil.
              Desliza hacia abajo y las historias avanzarán horizontalmente.
            </p>
          </div>
          <div className="mt-5 h-1 overflow-hidden rounded-full bg-black/10">
            <motion.div style={{ width: progressWidth }} className="h-full rounded-full bg-[#FF9500]" />
          </div>
        </div>

        <div className="relative mt-6 flex-1">
          <motion.div style={{ x }} className="flex h-full w-max snap-x snap-mandatory items-start gap-6 pl-[max(1rem,calc((100vw-80rem)/2+1rem))] pr-[max(1rem,calc((100vw-80rem)/2+1rem))]">
            {stories.map((story) => (
              <StoryCard key={story.project} {...story} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
