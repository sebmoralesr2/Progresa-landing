"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type StoryCardProps = {
  name: string;
  age: string;
  city: string;
  project: string;
  type: string;
  description: string;
  result: string;
  imageSrc: string;
};

export default function StoryCard({
  name,
  age,
  city,
  project,
  type,
  description,
  result,
  imageSrc,
}: StoryCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      className="group flex h-[min(64vh,560px)] min-h-[500px] w-[min(82vw,500px)] shrink-0 snap-center flex-col overflow-hidden rounded-lg bg-white shadow-lg shadow-black/5 ring-1 ring-black/10 transition-shadow hover:shadow-2xl hover:shadow-[#FF9500]/15"
    >
      <div className="relative h-48 shrink-0 overflow-hidden">
        <img
          src={imageSrc}
          alt={`Ilustración del proyecto ${project}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-[#171717]">
          {type}
        </div>
        <div className="absolute bottom-8 right-5 grid h-11 w-11 place-items-center rounded-lg bg-white/90 text-[#FF9500]">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-5">
        <p className="text-sm font-black text-[#FF9500]">
          {name}, {age} · {city}
        </p>
        <h3 className="mt-2 text-lg font-black text-[#171717]">{project}</h3>
        <p className="mt-3 text-sm leading-6 text-[#555555]">{description}</p>
        <div className="mt-auto rounded-lg bg-[#FFC800]/18 p-3 transition group-hover:bg-[#FFC800]/28">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#FF9500]">
            Resultado
          </p>
          <p className="mt-2 text-sm font-bold leading-5 text-[#171717]">
            {result}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
