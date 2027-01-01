import { createFileRoute, Link } from "@tanstack/react-router";
import bannerAbout from "@/assets/images/about-tech.webp";

export const Route = createFileRoute("/_app/about/")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Sobre - TechStation" }],
  }),
});

function RouteComponent() {
  return (
    <section className="flex flex-col md:flex-row items-center md:h-screen">
      <div className="h-100 md:h-full md:w-1/2">
        <img
          src={bannerAbout}
          alt="Profissional em estação de trabalho com equipamentos tech"
          decoding="async"
          className="size-full object-cover"
        />
      </div>

      <div className="px-8 py-16 lg:px-20 md:w-1/2 h-full flex flex-col justify-center">
        <h1 className="text-5xl lg:text-6xl font-medium text-heading mb-8">
          Sobre nós
        </h1>

        <p className="text-text-secondary text-lg leading-relaxed mb-5">
          Na TechStation, somos apaixonados por tecnologia e performance. Nosso
          objetivo é fornecer os melhores equipamentos para desenvolvedores,
          criadores e entusiastas que buscam elevar o nível de seus setups,
          unindo design premium e eficiência máxima.
        </p>

        <Link
          to="/our-stores"
          className="self-start inline-block text-xs font-bold text-text uppercase border-b-2 tracking-[2.5px] hover:text-accent transition-colors duration-500"
        >
          Saiba mais sobre nossas lojas
        </Link>
      </div>
    </section>
  );
}
