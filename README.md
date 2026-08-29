# Cantina Fácil

Aplicativo mobile de pedidos para cantina, desenvolvido em React Native com Expo e Firebase.

## Funcionalidades

- Cadastro, login e redefinição de senha (Firebase Authentication)
- Listagem de produtos por categoria, carregados em tempo real do Firestore
- Busca de produtos
- Detalhes do produto
- Carrinho de compras com gerenciamento de estado via Context API (adicionar, remover, alterar quantidade e cálculo automático do total)
- Fluxo de pagamento
- Histórico e detalhes de pedidos
- Perfil do usuário e carteira
- Notificações

## Tecnologias

- React Native + Expo
- Firebase (Authentication e Firestore)
- React Navigation (stack e bottom tabs)
- Context API

## Como rodar o projeto

```bash
cd cantina-facil-app
npm install
npx expo start
```

É necessário criar seu próprio projeto no Firebase e adicionar o arquivo de configuração em `firebase/firebaseConfig.js` (não incluído no repositório por segurança).
