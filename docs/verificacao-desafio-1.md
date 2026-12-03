# Matriz de verificação — Desafio 1

## Escopo

Esta matriz relaciona os critérios do Desafio 1 às evidências encontradas na página estática (`index.html`, `style.css` e `img/`). A verificação técnica não substitui a avaliação acadêmica nem a apresentação do projeto.

| Critério | Peso | Evidência |
| --- | --- | --- |
| HTML semântico | 2,0 | `header`, `nav`, `main`, `section`, três `article`, `footer` e `address`. |
| CSS e organização visual | 2,0 | Folha externa com variáveis, Flexbox e Grid; nenhum script, atributo `style` ou elemento `style`. |
| Responsividade | 1,5 | Cards limitados ao contêiner, navegação com quebra de linha e galeria adaptável. |
| Acessibilidade | 1,5 | Idioma declarado, hierarquia h1/h2/h3, textos alternativos, foco visível e link para pular ao conteúdo. |
| Git e GitHub | 1,0 | Repositório público com commits organizados por etapa. |
| GitHub Pages | 1,0 | Site publicado em https://vanessaneres30.github.io/nature-landing-page-desafio-1/ (branch `main`, pasta `/docs`). |
| Uso consciente de IA | 0,5 | Solicitações, contribuições e limites registrados no README. |
| Pitch / apresentação | 0,5 | Realizado pela autora; fora do escopo desta verificação. |

## Melhorias implementadas

- Documentação técnica específica do projeto.
- Imagens locais em WebP, com caminhos relativos e dimensões declaradas.
- Cards ajustados para não ultrapassar a largura de telas pequenas.
- Menu identificado, link para pular ao conteúdo, foco de teclado visível e respeito ao movimento reduzido.
- Título de contato promovido de `h3` para `h2`.
- E-mail e WhatsApp como links clicáveis, com aviso de abertura em nova aba.
- Remoção de links genéricos de redes sociais, desnecessários ao enunciado.
- Revisão ortográfica, gramatical e de concordância de todos os textos.

## Resultados

| Verificação | Resultado |
| --- | --- |
| HTML e CSS | Um `h1`, três cards, quatro imagens na galeria, IDs únicos e ausência de scripts e de CSS inline. |
| Imagens | Oito referências apontam para sete arquivos WebP válidos; a capa reutiliza uma imagem do conjunto. |
| Navegação e contatos | Todos os destinos internos existem; o e-mail exibido corresponde ao `mailto:` e o WhatsApp aponta para o número informado. |
| Publicação | O endereço do GitHub Pages respondeu com a página, a folha de estilos e as imagens. |

A verificação dos contatos se limita aos endereços dos links; o funcionamento dos aplicativos externos não foi testado.
