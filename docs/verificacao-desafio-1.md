# Matriz de verificação — Desafio 1

## Escopo

Revisão em 3 de dezembro de 2026, baseada nos arquivos estáticos anexados e nos critérios registrados na matriz anterior. O objeto de entrega é a página **estática**, não a aplicação React da prévia Lovable. Os testes locais não comprovam publicação no GitHub Pages, qualidade da apresentação ou domínio do código pela autora.

| Critério do enunciado | Peso | Implementação / evidência |
| --- | --- | --- |
| HTML semântico | 2,0 | `header`, `nav`, `main`, `section`, três `article`, `footer` e `address`. |
| CSS e organização visual | 2,0 | Folha externa, tokens CSS, Flexbox e Grid; nenhum script, atributo `style` ou elemento `style` na entrega estática. |
| Responsividade | 1,5 | Cards limitados ao contêiner, navegação com quebra de linha e galeria adaptável. Validação visual registrada após os testes. |
| Acessibilidade | 1,5 | Idioma declarado, hierarquia h1/h2/h3, alt descritivo, foco visível e link para pular ao conteúdo. Não equivale a auditoria WCAG completa. |
| Git e GitHub | 1,0 | Repositório informado registrado no README; histórico remoto e requisito de três commits ainda não confirmados. |
| GitHub Pages | 1,0 | URL prevista retornou HTTP 404 na consulta pública registrada na documentação anterior. Publicação pendente de confirmação. |
| Uso consciente de IA | 0,5 | Prompts reais da conversa, contribuição da IA e limites documentados. |
| Pitch / apresentação inicial | 0,5 | Responsabilidade da autora; não verificado. |

## Correções desta revisão

- Substituição do README genérico por documentação técnica específica.
- Separação explícita entre aplicação do editor e entrega acadêmica sem JavaScript.
- Remoção da dependência externa da fotografia de capa no pacote offline.
- Correção de cards que podiam exceder a largura de telas pequenas.
- Navegação identificada, link de salto, foco de teclado e respeito à preferência por movimento reduzido.
- Correção do título de contato de h3 para h2 e revisão de redação/concordância.
- E-mail e WhatsApp clicáveis, com abertura de nova aba informada no link de WhatsApp.
- Remoção de links genéricos de Instagram e Facebook: não são perfis da Naturê e não são necessários para cumprir o enunciado.
- URLs e situação da publicação registradas sem afirmar conclusão não verificada.

## Correções nos arquivos anexados

- O HTML referenciava arquivos JPG, enquanto as sete imagens fornecidas estavam em WebP. As imagens foram organizadas em `img/` e todas as oito referências foram ajustadas, incluindo a capa.
- O e-mail visível, o endereço `mailto:` e a documentação passaram a usar profissionalvanessaneres@gmail.com.
- O título principal da página passou a ser o `h1`. Os textos alternativos foram ajustados às imagens e os atributos de dimensão passaram a refletir os arquivos.
- O link de salto permanece oculto até receber foco. Os links ganharam indicador de foco em duas cores.
- O caminho relativo para esta matriz foi preservado, com o arquivo instalado em `docs/`.

## Pendências externas

1. Confirmar acesso ao repositório informado; a consulta pública anterior registrou 404, sem esclarecer se ele é privado.
2. Enviar o pacote estático e verificar pelo menos três commits significativos.
3. Ativar GitHub Pages e testar o site publicado.
4. Enviar os dois links na plataforma e realizar a apresentação.
5. Confirmar autoria/licença das imagens externas e a disponibilidade da atividade: o prazo do anexo foi 11/09/2026 às 23h59.

## Resultado da verificação desta versão

| Verificação | Resultado |
| --- | --- |
| HTML e CSS | Um `h1`, três cards, quatro imagens na galeria, IDs únicos, folha de estilos externa e ausência de scripts, manipuladores de eventos e CSS inline. |
| Imagens e caminhos locais | As oito referências apontam para sete arquivos WebP válidos, com dimensões conferidas. A capa reutiliza uma imagem do pacote. |
| Navegação e contatos | Todos os destinos internos existem. O e-mail visível corresponde ao `mailto:` e o WhatsApp aponta para o número informado. |
| Documentação | O README descreve os arquivos presentes e aponta para esta matriz. |
| Responsividade e acessibilidade | Flexbox, Grid, media queries, foco visível e movimento reduzido foram conferidos no código. A execução do Chromium local ficou indisponível nesta revisão, portanto a inspeção visual e os testes interativos desta versão continuam pendentes. |

A verificação dos contatos se limita aos endereços dos links. A prévia Lovable, a implantação e o histórico remoto ficaram fora desta verificação dos anexos.
