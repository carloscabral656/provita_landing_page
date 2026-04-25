# AGENTS.md

## Objetivo do projeto

Este projeto é uma landing page feita em React. O foco principal é entregar uma interface moderna, responsiva, acessível, rápida e fácil de manter.

## Stack esperada

- React
- TypeScript, se o projeto já estiver configurado
- Vite, Next.js ou estrutura existente do repositório
- CSS Modules, Tailwind CSS ou a solução de estilo já presente
- Componentes pequenos, reutilizáveis e bem nomeados

## Regras gerais para o Codex

- Antes de alterar código, leia a estrutura do projeto e identifique o padrão existente.
- Não troque a stack, framework ou arquitetura sem necessidade.
- Prefira mudanças pequenas, claras e fáceis de revisar.
- Não adicione dependências novas sem justificar.
- Preserve o estilo visual existente quando houver.
- Sempre que criar ou alterar componentes, mantenha o código limpo, legível e reutilizável.
- Evite soluções complexas para problemas simples.

## Boas práticas React

- Use componentes funcionais.
- Separe seções da landing page em componentes, por exemplo:
  - `Hero`
  - `Features`
  - `Benefits`
  - `Testimonials`
  - `Pricing`
  - `FAQ`
  - `CTA`
  - `Footer`
- Evite componentes muito grandes.
- Use props tipadas quando houver TypeScript.
- Evite lógica desnecessária em componentes puramente visuais.
- Use nomes descritivos para componentes, funções, variáveis e arquivos.
- Não duplique blocos de layout; extraia componentes reutilizáveis quando fizer sentido.

## UI e design

- Priorize design moderno, limpo e profissional.
- A landing page deve ser responsiva para mobile, tablet e desktop.
- Use espaçamentos consistentes.
- Garanta boa hierarquia visual com títulos, subtítulos e CTAs claros.
- Use botões com estados de hover, focus e disabled quando aplicável.
- Mantenha contraste adequado entre texto e fundo.
- Evite excesso de animações.
- Use animações sutis somente quando melhorarem a experiência.

## Acessibilidade

- Use HTML semântico: `header`, `main`, `section`, `nav`, `footer`.
- Todo botão deve ter texto claro ou `aria-label`.
- Imagens devem ter `alt` apropriado.
- Links devem indicar claramente o destino.
- Garanta navegação por teclado.
- Não dependa apenas de cor para comunicar informação.

## Performance

- Evite imagens pesadas.
- Use lazy loading para imagens fora da primeira dobra quando aplicável.
- Evite re-renderizações desnecessárias.
- Não adicione bibliotecas grandes para tarefas simples.
- Prefira CSS e componentes nativos antes de dependências externas.

## SEO básico

- A página deve ter estrutura clara de headings.
- Use apenas um `h1` principal.
- Inclua textos descritivos e relevantes.
- CTAs devem ser objetivos.
- Caso seja Next.js ou haja controle de metadata, configure:
  - title
  - description
  - Open Graph básico

## Estrutura sugerida

Quando fizer sentido, organize assim:

```txt
src/
  components/
    layout/
    sections/
    ui/
  assets/
  styles/
  data/
```
