# Matriz de verificação — Desafio 1

## Escopo

Revisão baseada no enunciado anexado, em 3 de dezembro de 2026. O objeto de entrega é a página **estática**, não a aplicação React da prévia Lovable. Os testes locais não comprovam publicação no GitHub Pages, qualidade da apresentação ou domínio do código pela autora.

| Critério do enunciado | Peso | Implementação / evidência |
| --- | --- | --- |
| HTML semântico | 2,0 | `header`, `nav`, `main`, `section`, três `article`, `footer` e `address`. |
| CSS e organização visual | 2,0 | Folha externa, tokens CSS, Flexbox e Grid; nenhum script, atributo `style` ou elemento `style` na entrega estática. |
| Responsividade | 1,5 | Cards limitados ao contêiner, navegação com quebra de linha e galeria adaptável. Validação visual registrada após os testes. |
| Acessibilidade | 1,5 | Idioma declarado, hierarquia h1/h2/h3, alt descritivo, foco visível e link para pular ao conteúdo. Não equivale a auditoria WCAG completa. |
| Git e GitHub | 1,0 | Repositório informado registrado no README; histórico remoto e requisito de três commits ainda não confirmados. |
| GitHub Pages | 1,0 | URL prevista retornou HTTP 404 na consulta pública desta revisão. Publicação pendente de confirmação. |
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

## Pendências externas

1. Confirmar acesso ao repositório informado; a API pública retornou 404, sem esclarecer se ele é privado.
2. Enviar o pacote estático e verificar pelo menos três commits significativos.
3. Ativar GitHub Pages e testar o site publicado.
4. Enviar os dois links na plataforma e realizar a apresentação.
5. Confirmar autoria/licença das imagens externas e a disponibilidade da atividade: o prazo do anexo foi 11/09/2026 às 23h59.

## Resultado da validação local

Validação em Chromium, em 3 de dezembro de 2026, para a prévia Lovable, a fonte estática servida localmente e o pacote aberto diretamente por `file://`:

| Verificação | Resultado |
| --- | --- |
| Larguras 320, 768 e 1280 px | Nove combinações de versão/tela sem rolagem horizontal. |
| Imagens | Oito elementos de imagem carregados em cada combinação: sete fotos distintas, com a foto de cuidados reutilizada como capa. |
| Fluxo principal | Link de salto por teclado → navegação Produtos → CTA para Contato, com destinos confirmados. |
| Contatos | Links `mailto:contato@nature.vanessaneres.com` e `https://wa.me/5581981719472` presentes. Não foi enviada mensagem nem confirmada a existência da caixa de e-mail. |
| Movimento reduzido | `scroll-behavior: auto` confirmado com a preferência ativada. |
| Erros de execução | Nenhum erro JavaScript de página observado na prévia durante o fluxo. |
| Inspeção visual | Capturas de cabeçalho, apresentação, produtos, galeria e contato revisadas em todas as nove combinações; sem sobreposição ou recorte incoerente observado. |
| Teste existente | `bunx vitest run src/test/app-routing.test.tsx --maxWorkers=2`: um teste aprovado. |

As verificações não constituem aprovação acadêmica. Não foram testados todos os navegadores, leitores de tela, entrega de e-mail, envio de WhatsApp ou o site remoto, que ainda retorna HTTP 404.
