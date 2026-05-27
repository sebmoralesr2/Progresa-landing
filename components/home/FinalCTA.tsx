import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-lg bg-[#FFC800] p-6 text-white shadow-2xl shadow-black/15 sm:p-10 lg:p-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">
              Tu comunidad puede cambiar con una idea. Empieza hoy.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
              Conversa con Progresa y convierte eso que tienes en mente en un proyecto social claro, organizado y listo para avanzar.
            </p>
          </div>
          <Link href="/chat" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9500] px-7 py-4 text-sm font-black text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#FFFFFF] text-[#FF9500]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Iniciar mi proyecto
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
