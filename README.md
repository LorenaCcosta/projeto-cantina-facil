# Cantina Fácil

Aplicativo mobile de pedidos para cantina, desenvolvido em React Native com Expo e Firebase.

## Funcionalidades

- Cadastro, login e redefinição de senha (Firebase Authentication)
- Listagem de produtos por categoria, carregados do Firestore
- Busca de produtos por texto e categoria
- Detalhes do produto com controle de quantidade
- Carrinho de compras com gerenciamento de estado via Context API (adicionar, remover, alterar quantidade e cálculo automático do total)
- Fluxo de pagamento
- Histórico e detalhes de pedidos em tempo real
- Perfil do usuário, carteira e notificações

## Arquitetura

O código-fonte em `cantina-facil-app/src` segue uma estrutura em camadas inspirada em Clean Architecture e princípios SOLID:

```text
src/
├── domain/          # Regras de negócio puras (entidades, constantes e casos de uso)
├── data/            # Infraestrutura Firebase, mappers, repositórios e container
├── presentation/    # Theme tokens, contexts, hooks, navigation, components e screens
└── shared/          # Utilitários puros (formatação e mapeamento de erros)
```

## Tecnologias

- React Native + Expo
- Firebase (Authentication e Firestore)
- React Navigation (stack e bottom tabs)
- Context API

## Como rodar o projeto

```bash
cd cantina-facil-app
cp .env.example .env
# Preencha as variáveis EXPO_PUBLIC_FIREBASE_* no arquivo .env
npm install
npx expo start
```

## Testes unitários

```bash
cd cantina-facil-app
npm test
```
