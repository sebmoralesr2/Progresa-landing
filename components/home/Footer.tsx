import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="#inicio" className="inline-flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#FF9500] text-white">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-black text-[#171717]">Progresa</p>
            <p className="text-sm font-semibold text-[#555555]">
              Plataforma de inteligencia artificial para jóvenes líderes.
            </p>
          </div>
        </Link>
        <p className="text-sm font-semibold text-[#555555]">
          Ideas que se convierten en proyectos comunitarios.
        </p>
      </div>
    </footer>
  );
}
