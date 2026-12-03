# Naturê Landing Page Desafio 1

## Descrição

Landing page responsiva de consultoria de beleza e reposição de cosméticos, desenvolvida por **Vanessa Neres** para o Desafio 1 — Tire sua Ideia do Papel. Apresenta cuidados diários, perfumaria e maquiagem, com informações de contato para atendimento personalizado.

## Links da entrega

- **Repositório informado:** https://github.com/vanessaneres30/nature-landing-page-desafio-1
- **GitHub Pages — endereço previsto, publicação não confirmada:** https://vanessaneres30.github.io/nature-landing-page-desafio-1/

Na verificação pública de **3 de dezembro de 2026**, a URL do site retornou HTTP 404. A API pública também não disponibilizou o repositório; ele pode ser privado, inexistente ou inacessível. O histórico remoto e a publicação precisam ser confirmados antes do envio na plataforma.

## Tecnologias

- **HTML5:** estrutura semântica, conteúdo, navegação por âncoras e metadados.
- **CSS3:** folha externa com propriedades personalizadas, Flexbox, Grid e media queries.
- **Git e GitHub:** versionamento e hospedagem do código.
- **GitHub Pages:** hospedagem estática prevista.
- **IA:** apoio documentado abaixo.

Esta entrega não contém JavaScript, CSS inline, elementos `<style>`, frameworks ou dependências de compilação. A prévia criada no Lovable usa uma stack diferente e não faz parte deste pacote.

## Estrutura do pacote

```text
.
├── index.html
├── style.css
├── img/
│   ├── cuidados.webp   # Também utilizada como fotografia de capa
│   ├── perfumaria.webp
│   ├── maquiagem.webp
│   ├── galeria1.webp
│   ├── galeria2.webp
│   ├── galeria3.webp
│   └── galeria4.webp
├── docs/
│   └── verificacao-desafio-1.md
└── README.md
```

Na fonte mantida no editor, as imagens utilizam URLs hospedadas no Lovable; no pacote de entrega, todas são locais e os caminhos são relativos. Não renomeie `img/` sem atualizar as referências no HTML.

## Estrutura e acessibilidade

- `header`: marca e `nav` identificada como menu principal.
- `main`: chamada principal, apresentação, produtos e galeria.
- `section`: agrupamento temático com títulos identificáveis.
- `article`: três cards demonstrativos de produtos.
- `footer` e `address`: e-mail e WhatsApp.
- Um `h1`, subtítulos `h2` e títulos dos cards `h3`.
- Imagens informativas com `alt` descritivo; capa decorativa com `alt=""`.
- Link para pular ao conteúdo, foco de teclado visível e idioma `pt-BR`.
- Layout adaptável, links longos com quebra de linha e respeito a `prefers-reduced-motion`.

Não há declaração de conformidade integral com WCAG. Os cards são demonstrativos; não há carrinho, pagamentos, formulários ou sistema de reposição automatizada.

## Execução local

Descompacte o pacote e abra `index.html` no navegador. Não é necessário instalar Node.js, executar comandos ou compilar arquivos. A página e as fotos funcionam offline; o acesso aos serviços externos de contato depende dos respectivos aplicativos e de conectividade.

## Publicação no GitHub Pages

1. Acesse o repositório informado e confirme que pode editar seu conteúdo.
2. Envie `index.html`, `style.css`, `img/`, `docs/` e `README.md` para a **raiz** do repositório; não envie somente o ZIP nem a aplicação Lovable.
3. Mantenha pelo menos três commits significativos. Não fabrique commits vazios e não reescreva o histórico já publicado.
4. Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**, branch **main** e pasta **/ (root)**. Salve.
5. Aguarde a implantação, abra a URL fornecida pelo GitHub e confira fotos, navegação, teclado, contatos e telas menores.
6. Somente após confirmar a publicação, envie os dois links na plataforma do curso.

Exemplos de mensagens, aplicáveis somente quando correspondem às alterações reais:

```text
feat: estrutura HTML semântica da landing page
style: estilização com CSS externo e responsividade
docs: README com descrição e uso da IA
```

Os três commits no repositório remoto não foram verificados nesta revisão.

## Uso consciente de IA

Prompts efetivamente registrados nesta conversa, sem atribuir à autora solicitações fictícias:

| Prompt | Apoio da IA |
| --- | --- |
| “Quero criar um site utilizando os arquivos anexos” | Adaptação da estrutura e do visual inicialmente fornecidos. |
| “Analise o texto anexo e veja se o site criado segue as orientações do mesmo. Corrija e ajuste o que estiver errado. Informe o que falta ser realizado.” | Comparação com o enunciado e preparação de uma versão HTML/CSS sem JavaScript. |
| “Verifique se o site está de acordo com o que é solicitado no desafio” | Revisão de requisitos e correção de legibilidade. |
| “Corrija o texto no final do site para: Desenvolvido para o Desafio 1 Kodie Academy. Aluna: Vanessa Neres” | Atualização da identificação acadêmica. |
| Solicitação de atualização dos contatos (resumo do registro histórico). | Correção do e-mail e do WhatsApp. |
| “Carregue as imagens que estão faltando no site” | Recuperação de fotografias e geração de três substitutas para imagens indisponíveis. |
| “Informe se o arquivo Readme deste projeto está adequado ou se precisa ser atualizado. Se precisar, coloque aqui a versão atual para que eu possa copiar e colar.” | Revisão da documentação e do registro de uso de IA. |
| “reescreva o README adequando ele ao que o desafio 1 solicita. faça tambem os ajustes necessários aos projeto e docomentaçoes. utilize termos mais tecnicos e deixe o projeto mais organizado e profissional. corrija falhas, bugs, erros, erros ortográficos e de concordancia.” | Organização desta revisão, correções de acessibilidade e atualização da documentação técnica. |
| Solicitação de verificar e corrigir os arquivos anexados (resumo da revisão atual). | Correção dos caminhos das imagens e do contato, ajustes de acessibilidade e testes locais. |

As fotografias de maquiagem, textura de creme e batom foram geradas com IA em uma etapa anterior; as demais vieram da seleção anterior de imagens externas. Não há registro completo de autoria/licenças das fotografias externas: isso precisa ser conferido antes de reutilização comercial. Os comandos internos de geração de imagens não são apresentados como prompts escritos pela aluna.

A IA oferece apoio, mas não substitui a compreensão do código. A autora deve saber explicar a hierarquia de títulos, as tags semânticas, os seletores CSS, Flexbox, Grid, as media queries, o fluxo de Git e as decisões de acessibilidade.

## Validação e pendências

Consulte [a matriz de verificação](docs/verificacao-desafio-1.md) para os resultados locais e as limitações. Ainda é necessário confirmar o repositório, os três commits, a publicação via GitHub Pages e o envio dos links; a apresentação e o domínio do código são responsabilidade da autora.

O prazo do enunciado foi **11 de setembro de 2026, às 23h59**. Confirme com a instituição se a atividade ainda recebe entregas.

## Autoria e contato

**Vanessa Neres** — Desafio 1, Kodie Academy.

- E-mail: [profissionalvanessaneres@gmail.com](mailto:profissionalvanessaneres@gmail.com)
- WhatsApp: [(81) 98171-9472](https://wa.me/5581981719472)

Não foi atribuída uma licença de software nesta revisão.
