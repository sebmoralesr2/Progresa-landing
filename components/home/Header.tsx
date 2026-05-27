"use client";

import Link from "next/link";
import { Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Historias", href: "#historias" },
  { label: "Guías", href: "#guias" },
  { label: "Iniciar chat", href: "/chat" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="#inicio" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#FF9500] text-white shadow-lg shadow-[#FF9500]/20">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-black leading-none text-[#171717]">
              Progresa
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5F5F5F]">
              Ideas que se convierten en proyectos
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-bold text-[#5F5F5F] transition hover:text-[#FF9500]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/chat"
          className="hidden items-center gap-2 rounded-full bg-[#FF9500] px-5 py-3 text-sm font-black text-white shadow-lg shadow-[#FF9500]/20 transition hover:-translate-y-0.5 hover:bg-[#FFC800] hover:text-[#171717] lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Conversa con Progresa
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white text-[#FF9500] shadow-sm lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-black/10 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Móvil">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#FFC800]/18 hover:text-[#FF9500]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
