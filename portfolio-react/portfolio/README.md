# Portfólio · João Vitor Gomes de Souza

Sou João Vitor, tenho 18 anos e estou nos primeiros períodos de Engenharia da Computação na Tech X. Este portfólio, feito em React, reúne os projetos em que atuei (Empresa São Paulo, Everest, Supernova e Clínicas do Ceuma) e carrega meus repositórios do GitHub em tempo real.

🔗 **Deploy:** https://SEU-PROJETO.vercel.app
📦 **Repositório:** https://github.com/SEU-USUARIO/SEU-REPOSITORIO

## Prints de tela

| Desktop | Mobile |
| --- | --- |
| ![Desktop](./docs/desktop.png) | ![Mobile](./docs/mobile.png) |

## Funcionalidades

- Navegação entre Início, Projetos, Sobre e uma página 404, com React Router
- Lista de projetos vinda da API do GitHub, com busca por texto e filtro por linguagem
- Estados de carregamento, erro e lista vazia
- Layout responsivo (mobile first) com Tailwind CSS
- Foco visível no teclado e respeito a `prefers-reduced-motion`

## Tecnologias

Python · React 18 · Vite · Tailwind CSS 3 · React Router 6 · API REST do GitHub · ESLint

## Como rodar localmente

```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
npm install
npm run dev
```

Edite `src/config.js` com seu nome, usuário do GitHub, LinkedIn e e-mail.

Para validar o build de produção:

```bash
npm run build
npm run preview
```

## Deploy

- **Vercel:** importe o repositório; o Vite é detectado automaticamente. O arquivo `vercel.json` redireciona todas as rotas para `index.html` (SPA fallback).
- **Netlify:** build `npm run build`, pasta `dist`. O arquivo `public/_redirects` contém `/* /index.html 200`, o que evita erro 404 ao acessar links diretos como `/projetos`.

## Estrutura

```
src/
├── components/   Header e Footer
├── pages/        Home, Projects, About, NotFound
├── config.js     Dados pessoais
└── App.jsx       Definição das rotas
```

## Reflexão: qual o impacto de ter um projeto documentado e publicado no portfólio?

Um projeto publicado e documentado prova que sei concluir o ciclo inteiro: planejar, programar, testar o build, publicar e explicar. O recrutador abre o link e vê o produto funcionando em vez de depender só do meu currículo.

O README é a primeira coisa que ele lê porque, em poucos minutos, mostra como eu me comunico. Descrição clara, prints, tecnologias e instruções para rodar indicam organização e cuidado com quem vai ler meu código, e isso é exatamente o que acontece no trabalho em equipe. Um repositório sem README obriga a pessoa a adivinhar o que ele faz, e a maioria não vai insistir.

Além disso, o projeto publicado funciona como evidência: o link do deploy mostra a responsividade, o consumo de API e a navegação, e o histórico de commits mostra minha evolução.
