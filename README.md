# Naturê Landing Page Desafio 1

Landing page do **Desafio 1 — Tire sua Ideia do Papel**, da Kodie Academy, desenvolvida por **Vanessa Neres**. A Naturê apresenta um conceito de consultoria personalizada e reposição de cosméticos, com três linhas demonstrativas: cuidados diários, perfumaria e maquiagem.

## Links e situação da entrega

- **Repositório informado:** https://github.com/vanessaneres30/nature-landing-page-desafio-1
- **Endereço previsto no GitHub Pages:** https://vanessaneres30.github.io/nature-landing-page-desafio-1/
- **Prévia Lovable:** https://id-preview--054509b6-41d9-457b-8a77-267c4dc910ca.lovable.app

Na verificação pública de **3 de dezembro de 2026**, o endereço do GitHub Pages retornou **HTTP 404**, e a API pública não disponibilizou o repositório. Isso não permite distinguir um repositório privado de um inexistente ou inacessível. A publicação e os três commits remotos **não foram confirmados**; o endereço previsto não deve ser apresentado como site publicado.

## Qual versão deve ser entregue?

O desafio permite **HTML5, CSS3, Git e GitHub**, mas proíbe **JavaScript, CSS inline e elementos `<style>` no HTML**.

Este ambiente mantém duas versões, com finalidades distintas:

| Versão | Localização | Finalidade |
| --- | --- | --- |
| Aplicação Lovable | `src/` | Prévia e manutenção no editor; utiliza React, TypeScript, TanStack Start e Tailwind CSS. **Não é a entrega do desafio.** |
| Página estática | `public/desafio-1/` | HTML semântico e CSS externo, sem scripts. |
| Pacote de entrega | ZIP atualizado disponibilizado em Files | Página estática com imagens locais, README específico e documentação; indicado para o repositório do curso. |

Não envie o build da aplicação Lovable como se fosse HTML/CSS puro. O pacote estático é independente de Node.js e de ferramentas de compilação.

## Organização do projeto

```text
.
├── README.md                    # Visão geral e distinção entre versões
├── AGENTS.md                    # Convenções de manutenção
├── docs/
│   └── verificacao-desafio-1.md  # Critérios, validações e pendências
├── public/desafio-1/
│   ├── index.html               # Fonte HTML5 da entrega estática
│   ├── style.css                # Estilos externos
│   └── README.md                # Documentação para o repositório do curso
├── src/
│   ├── assets/                  # Referências às imagens .webp hospedadas
│   ├── components/ui/           # Componentes da prévia
│   ├── routes/                  # Páginas e layout da prévia
│   ├── styles.css               # Tokens e estilos da prévia
│   └── test/                    # Testes automatizados
└── roadmap.md                   # Checklist desta revisão
```

A fonte estática servida no editor usa URLs de imagens hospedadas no Lovable. No pacote de entrega, essas referências são substituídas por arquivos em `img/`, incluindo a fotografia de capa. Assim, a página e suas imagens podem ser abertas offline; links para e-mail e WhatsApp continuam dependendo dos respectivos aplicativos e de conectividade.

## Implementação e requisitos

- **Semântica:** `header`, `nav`, `main`, `section`, `article`, `footer` e `address`.
- **Conteúdo:** marca, navegação por âncoras, chamada principal com CTA, apresentação, três cards, galeria com quatro fotografias e contatos.
- **Acessibilidade:** idioma `pt-BR`, um `h1`, subtítulos `h2` e títulos de cards `h3`, textos alternativos descritivos, link para pular ao conteúdo e foco de teclado visível. A foto de capa é decorativa e usa `alt=""`.
- **Layout:** Flexbox, CSS Grid, dimensões limitadas ao contêiner e ajustes para telas menores.
- **Movimento:** rolagem suave e transições desativadas quando `prefers-reduced-motion: reduce` está ativo.
- **Contato:** e-mail com `mailto:` e WhatsApp com `https://wa.me/5581981719472`. Links genéricos de redes sociais foram removidos; o desafio aceita informações de contato, sem exigir perfis sociais.

## Execução local

### Entrega estática

Descompacte o pacote e abra `index.html` no navegador. Não há instalação de dependências nem etapa de build. Para publicar, coloque o conteúdo do pacote na raiz do repositório do curso e configure GitHub Pages para `main` / `/ (root)`.

### Prévia Lovable — apenas desenvolvimento

```bash
bun install
bun run dev
bun run test
```

A prévia usa ferramentas não permitidas na entrega; esses comandos não são necessários para executar o pacote estático.

## Documentação do uso de IA

Prompts efetivamente registrados nesta conversa, sem atribuir à autora solicitações fictícias:

| Prompt | Apoio da IA |
| --- | --- |
| “Quero criar um site utilizando os arquivos anexos” | Adaptação da estrutura e do visual inicialmente fornecidos. |
| “Analise o texto anexo e veja se o site criado segue as orientações do mesmo. Corrija e ajuste o que estiver errado. Informe o que falta ser realizado.” | Comparação com o enunciado e preparação de uma versão HTML/CSS sem JavaScript. |
| “Verifique se o site está de acordo com o que é solicitado no desafio” | Revisão de requisitos e correção de legibilidade. |
| “Corrija o texto no final do site para: Desenvolvido para o Desafio 1 Kodie Academy. Aluna: Vanessa Neres” | Atualização da identificação acadêmica. |
| “Corrija o e-mail para: profissionalvanessaneres@gmail.com” e “Corrija o WhatsApp para: (81) 98171-9472” | Atualização dos contatos. |
| “Carregue as imagens que estão faltando no site” | Recuperação de fotografias e geração de três substitutas para imagens indisponíveis. |
| “Informe se o arquivo Readme deste projeto está adequado ou se precisa ser atualizado. Se precisar, coloque aqui a versão atual para que eu possa copiar e colar.” | Revisão da documentação e do registro de uso de IA. |
| “reescreva o README adequando ele ao que o desafio 1 solicita. faça tambem os ajustes necessários aos projeto e docomentaçoes. utilize termos mais tecnicos e deixe o projeto mais organizado e profissional. corrija falhas, bugs, erros, erros ortográficos e de concordancia.” | Organização desta revisão, correções de acessibilidade e atualização da documentação técnica. |

As fotografias de maquiagem, textura de creme e batom foram geradas com IA em uma etapa anterior; as demais vieram da seleção anterior de imagens externas. Não há registro completo de autoria/licenças das fotografias externas: isso precisa ser conferido antes de reutilização comercial. Os comandos internos de geração de imagens não são apresentados como prompts escritos pela aluna.

A IA oferece apoio, mas não substitui a compreensão do código. A autora deve saber explicar a hierarquia de títulos, as tags semânticas, os seletores CSS, Flexbox, Grid, as media queries, o fluxo de Git e as decisões de acessibilidade.

## Validação e pendências

Consulte [a matriz de verificação](docs/verificacao-desafio-1.md). A versão estática corrigida (imagens `.webp` em `img/`) está em `docs/` e em `public/desafio-1/`; para o GitHub Pages, use **main** / **/docs** para o escopo validado e as limitações. Não se declara conformidade integral com WCAG nem nota garantida.

Para concluir a entrega acadêmica:

1. Confirmar o acesso ao repositório informado e enviar o **pacote estático**, não a aplicação Lovable.
2. Manter pelo menos **três commits significativos**, sem fabricar histórico ou reescrever commits existentes. Exemplos: `feat: estrutura HTML semântica da landing page`, `style: estilização com CSS externo e responsividade`, `docs: README com descrição e uso da IA`.
3. Habilitar GitHub Pages, abrir a URL publicada e conferir imagens, navegação e contatos.
4. Enviar na plataforma os links do repositório e do site efetivamente publicado.
5. Preparar a apresentação e revisar a autoria/licença das fotografias externas.

O prazo indicado no anexo era **11 de setembro de 2026, às 23h59**; confirme com a instituição se o envio ainda está disponível.

## Autoria e contato

**Vanessa Neres** — Desafio 1, Kodie Academy.

- E-mail: [profissionalvanessaneres@gmail.com](mailto:profissionalvanessaneres@gmail.com)
- WhatsApp: [(81) 98171-9472](https://wa.me/5581981719472)

Não foi atribuída uma licença de software ao projeto nesta revisão.
