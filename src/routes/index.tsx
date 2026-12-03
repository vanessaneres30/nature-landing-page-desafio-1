import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import imgCuidados from "@/assets/cuidados.webp.asset.json";
import imgPerfumaria from "@/assets/perfumaria.webp.asset.json";
import imgMaquiagem from "@/assets/maquiagem.webp.asset.json";
import imgGaleria1 from "@/assets/galeria1.webp.asset.json";
import imgGaleria2 from "@/assets/galeria2.webp.asset.json";
import imgGaleria3 from "@/assets/galeria3.webp.asset.json";
import imgGaleria4 from "@/assets/galeria4.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naturê | Consultoria de Beleza" },
      { name: "description", content: "Consultoria personalizada e reposição inteligente de cosméticos: cuidados diários, perfumaria e maquiagem." },
      { property: "og:title", content: "Naturê | Consultoria de Beleza" },
      { property: "og:description", content: "Consultoria personalizada e reposição inteligente dos seus cosméticos favoritos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const linhas = [
  { img: imgCuidados.url, alt: "Frascos de cosméticos de cuidados diários", t: "Cuidados Diários", d: "Hidratação e nutrição para a sua pele todos os dias, com fragrâncias inesquecíveis." },
  { img: imgPerfumaria.url, alt: "Vidro de perfume elegante", t: "Perfumaria", d: "As melhores essências para marcar a sua presença por onde passar." },
  { img: imgMaquiagem.url, alt: "Pincéis e paletas de maquiagem", t: "Maquiagem", d: "Cores e texturas incríveis para realçar a sua beleza natural." },
];
const galeria = [
  [imgGaleria1.url, "Produtos de cuidado da pele em um banheiro"],
  [imgGaleria2.url, "Textura de creme hidratante"],
  [imgGaleria3.url, "Mãos com esmalte rosa segurando um frasco"],
  [imgGaleria4.url, "Detalhe de um batom vermelho"],
];
const nav = [["#sobre", "Sobre"], ["#produtos", "Produtos"], ["#galeria", "Galeria"], ["#contato", "Contato"]];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans leading-relaxed text-foreground">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <header className="flex flex-wrap items-center justify-between gap-3 bg-brand px-[5%] py-4 text-brand-foreground">
        <h1 className="text-3xl font-bold">Naturê</h1>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="font-semibold transition-colors hover:text-peach">{l}</a></li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className="hero-bg relative isolate overflow-hidden px-4 py-16 text-center text-brand-foreground md:py-24" aria-labelledby="titulo-principal">
          <img src={imgCuidados.url} alt="" className="hero-photo" fetchPriority="high" />
          <h2 id="titulo-principal" className="mb-4 text-3xl font-bold md:text-4xl">Beleza e cuidado na palma da sua mão</h2>
          <p className="mx-auto mb-8 max-w-[600px] text-lg md:text-xl">Consultoria personalizada e reposição inteligente dos seus cosméticos favoritos. Nunca mais fique sem o seu produto essencial.</p>
          <Button asChild size="lg" className="h-auto whitespace-normal rounded-lg bg-peach px-8 py-3 text-lg font-bold text-foreground hover:bg-peach-hover"><a href="#contato">Quero uma consultoria</a></Button>
        </section>
        <section id="sobre" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Sobre o projeto Naturê</h2>
          <p className="mx-auto max-w-[800px] text-lg">A Naturê nasceu para transformar a forma como você repõe seus itens de beleza. Por meio de um acompanhamento próximo e personalizado, ajudamos você a manter à mão os produtos de cuidados diários, perfumaria e maquiagem que mais ama, com a comodidade de um atendimento via WhatsApp.</p>
        </section>
        <section id="produtos" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Nossas Linhas</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {linhas.map((c) => (
              <article key={c.t} className="w-full max-w-[300px] overflow-hidden rounded-lg bg-card text-left shadow-card transition-transform motion-safe:hover:-translate-y-1">
                <img src={c.img} alt={c.alt} className="h-[200px] w-full object-cover" loading="lazy" />
                <h3 className="px-4 pb-2 pt-4 text-xl font-bold text-brand">{c.t}</h3>
                <p className="px-4 pb-4 text-[0.95rem]">{c.d}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="galeria" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Galeria de Inspirações</h2>
          <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4">
            {galeria.map(([s, a]) => (
              <img key={s} src={s} alt={a} className="h-[200px] w-full rounded-lg object-cover" loading="lazy" />
            ))}
          </div>
        </section>
      </main>
      <footer id="contato" className="bg-brand px-[5%] py-8 text-center text-brand-foreground">
        <div className="mb-6 space-y-1">
          <h2 className="mb-2 text-2xl font-bold text-peach">Fale com a Naturê</h2>
          <p>Vamos agendar sua reposição inteligente?</p>
          <address className="break-words not-italic">
            <p><strong>E-mail:</strong> <a className="underline underline-offset-4" href="mailto:profissionalvanessaneres@gmail.com">profissionalvanessaneres@gmail.com</a></p>
            <p><strong>WhatsApp:</strong> <a className="underline underline-offset-4" href="https://wa.me/5581981719472" target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Naturê pelo WhatsApp (abre em nova aba)">(81) 98171-9472</a></p>
          </address>
        </div>
        <div className="border-t border-brand-foreground/20 pt-4 text-sm opacity-80">
          <p>Desenvolvido para o Desafio 1 Kodie Academy. Aluna: Vanessa Neres</p>
        </div>
      </footer>
    </div>
  );
}
