import { Brush, Cpu, Dumbbell, GraduationCap, Handshake, Heart, Leaf, UsersRound } from "lucide-react";
import AnimatedCard from "./AnimatedCard";
import SectionBadge from "./SectionBadge";

const projects = [
  {
    icon: Brush,
    title: "Cultura",
    image: "/categorias/cultura.webp",
    text: "Escuelas de danza, música, teatro, fotografía o muralismo.",
  },
  {
    icon: GraduationCap,
    title: "Educación",
    image: "/categorias/educacion.webp",
    text: "Tutorías, clubes de lectura, refuerzo escolar y mentorías.",
  },
  {
    icon: Leaf,
    title: "Medioambiente",
    image: "/categorias/medioambiente.webp",
    text: "Huertas, reciclaje, limpieza de espacios y educación ambiental.",
  },
  {
    icon: Dumbbell,
    title: "Deporte",
    image: "/categorias/deporte.webp",
    text: "Torneos, escuelas deportivas y convivencia juvenil.",
  },
  {
    icon: Cpu,
    title: "Tecnología",
    image: "/categorias/tecnologia.webp",
    text: "Clubes digitales, formación en IA, robótica o programación.",
  },
  {
    icon: Handshake,
    title: "Emprendimiento",
    image: "/categorias/emprendimiento.webp",
    text: "Ideas productivas, ferias juveniles y formación financiera.",
  },
  {
    icon: Heart,
    title: "Salud mental",
    image: "/categorias/salud-mental.webp",
    text: "Círculos de escucha, bienestar emocional y prevención.",
  },
  {
    icon: UsersRound,
    title: "Inclusión social",
    image: "/categorias/inclusion-social.webp",
    text: "Espacios accesibles, acompañamiento y participación diversa.",
  },
];

export default function ProjectTypes() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Tipos de proyectos</SectionBadge>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#171717] sm:text-4xl">
            Crea proyectos para cambiar tu entorno
          </h2>
          <p className="mt-4 text-base leading-8 text-[#555555]">
            Con Progresa puedes crear proyectos culturales, ambientales,
            educativos, tecnológicos, deportivos y comunitarios.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <AnimatedCard
              key={project.title}
              delay={(index % 4) * 0.04}
              className="group overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/10 transition-shadow hover:shadow-2xl hover:shadow-[#FF9500]/12"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={`Ilustración de ${project.title}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-white/90 text-[#FF9500] shadow-sm ring-1 ring-black/10">
                  <project.icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-black text-[#171717]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#555555]">
                  {project.text}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
