import { createFileRoute } from "@tanstack/react-router";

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
  { img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80", alt: "Frascos de cosméticos de cuidados diários", t: "Cuidados Diários", d: "Hidratação e nutrição para a sua pele todos os dias, com fragrâncias inesquecíveis." },
  { img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80", alt: "Vidro de perfume elegante", t: "Perfumaria", d: "As melhores essências para marcar a sua presença por onde passar." },
  { img: "https://images.unsplash.com/photo-1512496115841-cad0aaf90443?w=400&q=80", alt: "Pincéis e paletas de maquiagem", t: "Maquiagem", d: "Cores e texturas incríveis para realçar a sua beleza natural." },
];
const galeria = [
  ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80", "Mulher sorrindo aplicando creme no rosto"],
  ["https://images.unsplash.com/photo-1615397323282-31086dd3b2b4?w=300&q=80", "Textura de creme hidratante"],
  ["https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=300&q=80", "Kit de cosméticos organizado"],
  ["https://images.unsplash.com/photo-1571781526291-c477ebef0124?w=300&q=80", "Detalhe de um batom vermelho"],
];
const nav = [["#sobre", "Sobre"], ["#produtos", "Produtos"], ["#galeria", "Galeria"], ["#contato", "Contato"]];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans leading-relaxed text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-brand px-[5%] py-4 text-brand-foreground">
        <h1 className="text-3xl font-bold tracking-[2px]">Naturê</h1>
        <nav>
          <ul className="flex flex-wrap gap-6">
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="font-semibold transition-colors hover:text-peach">{l}</a></li>
            ))}
          </ul>
        </nav>
      </header>
      <main>
        <section className="hero-bg px-4 py-24 text-center text-brand-foreground">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Beleza e Cuidado na Palma da Sua Mão</h2>
          <p className="mx-auto mb-8 max-w-[600px] text-lg md:text-xl">Consultoria personalizada e reposição inteligente dos seus cosméticos favoritos. Nunca mais fique sem o seu produto essencial.</p>
          <a href="#contato" className="inline-block rounded-full bg-peach px-8 py-3 text-lg font-bold text-foreground transition-colors hover:bg-peach-hover">Quero uma Consultoria</a>
        </section>
        <section id="sobre" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Sobre o Projeto Naturê</h2>
          <p className="mx-auto max-w-[800px] text-lg">O Naturê nasceu para transformar a forma como você repõe seus itens de beleza. Através de um acompanhamento próximo e inteligente, garantimos que você tenha sempre à mão os produtos de cuidados diários, perfumaria e maquiagem que mais ama, com a comodidade de um atendimento via WhatsApp.</p>
        </section>
        <section id="produtos" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Nossas Linhas</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {linhas.map((c) => (
              <article key={c.t} className="w-[300px] overflow-hidden rounded-[10px] bg-card text-left shadow-card transition-transform hover:-translate-y-1">
                <img src={c.img} alt={c.alt} className="h-[200px] w-full object-cover" loading="lazy" />
                <h3 className="px-4 pb-2 pt-4 text-xl font-bold text-brand">{c.t}</h3>
                <p className="px-4 pb-4 text-[0.95rem]">{c.d}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="galeria" className="px-[5%] py-16 text-center">
          <h2 className="mb-8 text-3xl font-bold text-brand">Galeria de Inspirações</h2>
          <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
            {galeria.map(([s, a]) => (
              <img key={s} src={s} alt={a} className="h-[200px] w-full rounded-lg object-cover" loading="lazy" />
            ))}
          </div>
        </section>
      </main>
      <footer id="contato" className="bg-brand px-[5%] py-8 text-center text-brand-foreground">
        <div className="mb-6 space-y-1">
          <h3 className="mb-2 text-2xl font-bold text-peach">Fale com a Naturê</h3>
          <p>Pronta para agendar sua reposição inteligente?</p>
          <p><strong>Email:</strong> contato@nature.exemplo.com</p>
          <p><strong>WhatsApp:</strong> (81) 90000-0000</p>
        </div>
        <div className="border-t border-brand-foreground/20 pt-4 text-sm opacity-80">
          <p>&copy; 2026 Naturê Consultoria. Desenvolvido para o Desafio Kodie Academy.</p>
        </div>
      </footer>
    </div>
  );
}
