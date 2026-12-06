# Cantina Fácil

[![CI](https://github.com/LorenaCcosta/projeto-cantina-facil/actions/workflows/ci.yml/badge.svg)](https://github.com/LorenaCcosta/projeto-cantina-facil/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/LorenaCcosta/projeto-cantina-facil/actions/workflows/pages.yml/badge.svg)](https://github.com/LorenaCcosta/projeto-cantina-facil/actions/workflows/pages.yml)
[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2053-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.79-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Code Style](https://img.shields.io/badge/Code%20Style-ESLint%20%2B%20Prettier-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

Aplicativo mobile e web de pedidos para cantina, desenvolvido em React Native com Expo e Firebase.

> **Demo Web (GitHub Pages):** https://lorenaccosta.github.io/projeto-cantina-facil/

## Funcionalidades

- Cadastro, login e redefinição de senha (Firebase Authentication)
- Listagem de produtos por categoria, carregados do Firestore
- Busca de produtos por texto e categoria
- Detalhes do produto com controle de quantidade
- Carrinho de compras com gerenciamento de estado via Context API (estado e ações segregados)
- Fluxo de pagamento
- Histórico e detalhes de pedidos em tempo real
- Perfil do usuário, carteira e notificações

## Arquitetura

O código-fonte em `cantina-facil-app/src` segue uma estrutura em camadas inspirada em Clean Architecture e princípios SOLID, com camadas centrais tipadas em **TypeScript (strict)**:

```text
src/
├── domain/          # Regras de negócio puras e contratos em TypeScript (types, entities, usecases)
├── data/            # Infraestrutura Firebase, mappers, repositórios tipados e container
├── presentation/    # Theme tokens, contexts, hooks, navigation, components e screens
└── shared/          # Utilitários puros tipados (formatters e firebaseErrorMapper)
```

## Tecnologias

- React Native + Expo (Android, iOS e Web)
- TypeScript (strict nas camadas `domain`, `data`, `shared`, `theme` e `routes`)
- Firebase (Authentication e Firestore)
- React Navigation (stack e bottom tabs)
- Context API
- ESLint + Prettier + `node:test`

## Como rodar o projeto

```bash
cd cantina-facil-app
cp .env.example .env
# Preencha as variáveis EXPO_PUBLIC_FIREBASE_* no arquivo .env
npm install
npx expo start
```

## Scripts disponíveis (`cantina-facil-app/`)

| Script | Descrição |
|---|---|
| `npm start` | Inicia o servidor Expo |
| `npm run web` | Inicia o app na versão Web |
| `npm test` | Executa os testes unitários com `node:test` |
| `npm run typecheck` | Executa `tsc --noEmit` em modo strict |
| `npm run lint` | Executa ESLint em todo o projeto |
| `npm run format` | Formata os arquivos com Prettier |
| `npm run format:check` | Verifica a formatação com Prettier |
| `npm run build:web` | Gera o bundle estático Expo Web em `dist/` |

## CI/CD e GitHub Pages

- **CI ([ci.yml](.github/workflows/ci.yml))**: executa `typecheck`, `lint`, `format:check`, `test` e `build:web` em pushes e Pull Requests para `main`.
- **GitHub Pages ([pages.yml](.github/workflows/pages.yml))**: publica automaticamente o build estático do Expo Web em pushes para `main`.
  - Para ativar no repositório pela primeira vez, acesse **Settings → Pages → Source** e selecione **GitHub Actions**.
