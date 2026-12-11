# Portfólio · João Vitor Gomes de Souza

Sou João Vitor, tenho 18 anos e estou nos primeiros períodos de Engenharia da Computação na Tech X. Este portfólio, feito em React, reúne os projetos em que atuei (Empresa São Paulo, Everest, Supernova e Clínicas do Ceuma) e carrega meus repositórios do GitHub em tempo real.

🔗 **Deploy:** https://portfolio-vuhs.vercel.app/
📦 **Repositório:** https://github.com/joaovtorgs1/portfolio-react

## Prints de tela

| Desktop | Mobile |
| --- | --- |
| ![Desktop](./desktop.png) | ![Mobile](./mobile.png) |

## Funcionalidades

- Navegação entre Início, Projetos, Sobre e uma página 404, com React Router
- Lista de projetos vinda da API do GitHub, com busca por texto e filtro por linguagem
- Estados de carregamento, erro e lista vazia
- Layout responsivo com Tailwind CSS
- Foco visível no teclado e respeito a `prefers-reduced-motion`

## Tecnologias

Python · React 18 · Vite · Tailwind CSS 3 · React Router 6 · API REST do GitHub · ESLint

## Como rodar localmente

```bash
git clone https://github.com/joaovtorgs1/portfolio-react.git
cd portfolio-react/portfolio
npm install
npm run dev
```

Para validar o build de produção:

```bash
npm run build
npm run preview
```

## Deploy

Publicado na Vercel. O arquivo `vercel.json` redireciona todas as rotas para `index.html`, o que evita erro 404 ao abrir links diretos como `/projetos`.

## Reflexão: qual o impacto de ter um projeto documentado e publicado no portfólio?

Ter um projeto documentado e publicado no portfólio mostra que eu consigo levar uma ideia do início ao fim. Quando um recrutador abre o meu link, ele não precisa imaginar como o projeto funciona: ele vê o site no ar, navega pelas páginas, testa no celular e confere que os dados da API aparecem de verdade. Isso vale mais do que apenas escrever "sei React" no currículo.

O README é a primeira coisa que o recrutador lê porque ele mostra, em poucos minutos, como eu explico e organizo o meu trabalho. Com a descrição do projeto, os prints, as tecnologias e o passo a passo para rodar, qualquer pessoa entende o que eu fiz sem precisar me perguntar. Isso é importante em uma equipe, onde outras pessoas vão ler e dar continuidade ao meu código.

Para mim, que estou começando em Engenharia da Computação, esse projeto também mostra que sei terminar o que começo: programei, testei o build, publiquei online e documentei. Além disso, o meu histórico no GitHub registra a minha evolução e me dá confiança para participar de projetos reais, como os que já fiz para empresas.
