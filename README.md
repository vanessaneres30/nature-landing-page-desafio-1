# Naturê Landing Page Desafio 1

Landing page desenvolvida para o **Desafio 1 — Tire sua Ideia do Papel**, da Kodie Academy, por **Vanessa Neres**. A Naturê apresenta um conceito de consultoria personalizada e reposição de cosméticos, com três linhas demonstrativas: cuidados diários, perfumaria e maquiagem.

## Links

- **Repositório:** https://github.com/vanessaneres30/nature-landing-page-desafio-1
- **Site publicado (GitHub Pages):** https://vanessaneres30.github.io/nature-landing-page-desafio-1/

## Versões do projeto

| Versão | Localização | Finalidade |
| --- | --- | --- |
| Página estática | `docs/` (publicada) e `public/desafio-1/` | Entrega do desafio, em HTML5 e CSS3, sem JavaScript. |
| Aplicação Lovable | `src/` | Prévia de desenvolvimento em React, TypeScript, TanStack Start e Tailwind CSS. Não integra a entrega. |

## Organização do projeto

```text
.
├── README.md                # Visão geral do projeto
├── AGENTS.md                # Convenções de manutenção
├── docs/                    # Página estática publicada no GitHub Pages
│   ├── index.html
│   ├── style.css
│   ├── img/                 # Imagens WebP locais
│   ├── README.md            # Documentação da entrega
│   └── verificacao-desafio-1.md
├── public/desafio-1/        # Cópia da página estática servida na prévia
└── src/                     # Aplicação da prévia Lovable e testes
```

## Implementação e requisitos

- **Semântica:** `header`, `nav`, `main`, `section`, `article`, `footer` e `address`.
- **Conteúdo:** marca, navegação por âncoras, chamada principal com CTA, apresentação, três cards, galeria com quatro fotografias e contatos.
- **Acessibilidade:** idioma `pt-BR`, um `h1`, subtítulos `h2` e títulos de cards `h3`, textos alternativos descritivos, link para pular ao conteúdo e foco de teclado visível. A foto de capa é decorativa e usa `alt=""`.
- **Layout:** Flexbox, CSS Grid, dimensões limitadas ao contêiner e ajustes para telas menores.
- **Movimento:** rolagem suave e transições desativadas quando `prefers-reduced-motion: reduce` está ativo.
- **Contato:** e-mail com `mailto:` e WhatsApp com `https://wa.me/5581981719472`. Links genéricos de redes sociais foram removidos; o desafio aceita informações de contato, sem exigir perfis sociais.

## Etapas de elaboração e uso de IA

As etapas de elaboração, o registro de uso de IA e a descrição técnica da página estão em [docs/README.md](docs/README.md). A verificação dos critérios está em [docs/verificacao-desafio-1.md](docs/verificacao-desafio-1.md).

## Execução local

- **Página estática:** abra `docs/index.html` no navegador.
- **Prévia Lovable (desenvolvimento):** `bun install`, `bun run dev` e `bun run test`.

## Autoria e contato

**Vanessa Neres** — Desafio 1, Kodie Academy.

- E-mail: [profissionalvanessaneres@gmail.com](mailto:profissionalvanessaneres@gmail.com)
- WhatsApp: [(81) 98171-9472](https://wa.me/5581981719472)

