# Naturê Landing Page Desafio 1

## Descrição

A Naturê é uma landing page responsiva que apresenta um serviço de consultoria de beleza e reposição programada de cosméticos. O projeto foi desenvolvido por **Vanessa Neres** para o **Desafio 1 — Tire sua Ideia do Papel**, da Kodie Academy, e reúne três linhas de produtos (cuidados diários, perfumaria e maquiagem), uma galeria de inspirações e canais de contato para atendimento personalizado.

## Links

- **Repositório:** https://github.com/vanessaneres30/nature-landing-page-desafio-1
- **Site publicado (GitHub Pages):** https://vanessaneres30.github.io/nature-landing-page-desafio-1/

## Tecnologias

- **HTML5:** estrutura semântica, navegação por âncoras e metadados.
- **CSS3:** folha de estilos externa com propriedades personalizadas, Flexbox, CSS Grid e media queries.
- **Git e GitHub:** controle de versão e hospedagem do código.
- **GitHub Pages:** publicação do site estático.
- **Inteligência artificial:** apoio ao desenvolvimento, conforme descrito abaixo.

A página não utiliza JavaScript, CSS inline, elementos `<style>`, frameworks nem etapas de compilação.

## Estrutura de arquivos

```text
.
├── index.html
├── style.css
├── img/
│   ├── cuidados.webp   # Também utilizada como imagem de capa
│   ├── perfumaria.webp
│   ├── maquiagem.webp
│   ├── galeria1.webp
│   ├── galeria2.webp
│   ├── galeria3.webp
│   └── galeria4.webp
├── verificacao-desafio-1.md
└── README.md
```

Todas as imagens são locais e referenciadas por caminhos relativos.

## Estrutura semântica e acessibilidade

- `header` com a marca e um `nav` identificado como menu principal.
- `main` com chamada principal, apresentação, produtos e galeria.
- `section` para cada bloco temático, com título próprio.
- `article` para cada um dos três cards de produtos.
- `footer` e `address` com e-mail e WhatsApp.
- Hierarquia de títulos com um único `h1`, subtítulos `h2` e títulos de cards `h3`.
- Textos alternativos descritivos nas imagens informativas e `alt=""` na imagem decorativa de capa.
- Idioma `pt-BR`, link para pular ao conteúdo, foco de teclado visível e respeito à preferência `prefers-reduced-motion`.
- Layout adaptável a celulares, tablets e computadores.

Os cards têm caráter demonstrativo: o projeto não inclui carrinho, pagamentos nem formulários.

## Etapas de elaboração

1. **Concepção:** definição da proposta da marca Naturê, do público-alvo e das seções da página, a partir dos rascunhos iniciais de HTML, CSS e README.
2. **Estruturação em HTML5:** construção da página com tags semânticas, hierarquia de títulos e navegação interna por âncoras.
3. **Estilização em CSS3:** criação de uma folha de estilos externa com paleta de cores definida em variáveis, cards em Flexbox e galeria em CSS Grid.
4. **Responsividade:** ajustes com media queries e dimensões fluidas para evitar rolagem horizontal em telas pequenas.
5. **Acessibilidade:** inclusão de textos alternativos, link para pular ao conteúdo, foco visível e redução de animações quando solicitada pelo sistema.
6. **Conteúdo e identidade:** revisão dos textos, atualização dos contatos e da identificação acadêmica no rodapé.
7. **Imagens:** organização das fotografias em formato WebP na pasta `img/`, com caminhos relativos e dimensões declaradas.
8. **Revisão de requisitos:** comparação da página com os critérios do desafio e registro dos resultados na [matriz de verificação](verificacao-desafio-1.md).
9. **Versionamento e publicação:** envio dos arquivos ao repositório no GitHub, em commits organizados por etapa, e publicação pelo GitHub Pages.

## Uso consciente de IA

A IA foi utilizada como ferramenta de apoio ao longo do desenvolvimento. Principais solicitações realizadas:

| Solicitação | Contribuição da IA |
| --- | --- |
| “Quero criar um site utilizando os arquivos anexos” | Adaptação da estrutura e do visual fornecidos inicialmente. |
| “Analise o texto anexo e veja se o site criado segue as orientações do mesmo. Corrija e ajuste o que estiver errado. Informe o que falta ser realizado.” | Comparação com o enunciado e preparação de uma versão em HTML e CSS, sem JavaScript. |
| “Verifique se o site está de acordo com o que é solicitado no desafio” | Revisão dos requisitos e correção de legibilidade. |
| “Corrija o texto no final do site para: Desenvolvido para o Desafio 1 Kodie Academy. Aluna: Vanessa Neres” | Atualização da identificação acadêmica. |
| Atualização dos contatos | Correção do e-mail e do WhatsApp. |
| “Carregue as imagens que estão faltando no site” | Recuperação das fotografias e geração de imagens substitutas. |
| Revisões do README | Organização da documentação técnica e do registro de uso de IA. |
| Correção dos arquivos e substituição das imagens | Ajuste dos caminhos das imagens, revisão de acessibilidade e testes. |
| Revisão final de redação | Correção ortográfica e gramatical do site e da documentação. |

As fotografias de maquiagem, textura de creme e batom foram geradas com IA; as demais provêm de bancos de imagens externos, cuja autoria e licença devem ser conferidas antes de qualquer uso comercial.

Todo o código produzido com apoio da IA foi revisado e compreendido pela autora.

## Execução local

Abra o arquivo `index.html` em qualquer navegador. Não é necessário instalar dependências nem compilar arquivos; a página e as imagens funcionam offline.

## Autoria e contato

**Vanessa Neres** — Desafio 1, Kodie Academy.

- E-mail: [profissionalvanessaneres@gmail.com](mailto:profissionalvanessaneres@gmail.com)
- WhatsApp: [(81) 98171-9472](https://wa.me/5581981719472)
