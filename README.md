# E.L.A.S - Aplicativo

Aplicativo do projeto E.L.A.S, feito em React Native com Expo. Ele é voltado para mulheres com medida protetiva e tem cadastro, login, lista de locais de apoio e um botão de emergência.

Os dados ficam no MySQL do XAMPP. O app se comunica com a API em PHP que fica na pasta `elas-api` (ver o LEIA-ME de lá).

## Telas

- Home: tela inicial, com os botões de login e cadastro.
- Cadastro: nome, CPF, telefone, número da medida protetiva e senha.
- Login: entrada com CPF e senha.
- Painel: menu principal depois do login.
- Ajuda: locais de apoio mais próximos e botão de emergência.
- Configurações: notificações, modo escuro e sair.
- Chat, Informativo e Produto: telas de demonstração, ainda sem ligação com o banco.

## Pastas

- `src/screens`: telas do app
- `src/navigation`: navegação (stack e menu lateral)
- `src/services/apiService.ts`: comunicação com a API em PHP

## Como rodar

Com o Apache e o MySQL ligados no XAMPP:

```
npm install
npx expo start
```

Depois é só abrir o Expo Go no celular e ler o QR Code. O celular precisa estar na mesma rede Wi-Fi do computador. Se o app não encontrar a API, coloque o IP do computador em `IP_MANUAL`, no arquivo `src/services/apiService.ts`.

## Observação

No TCC aparecem só os trechos principais do código. O código completo está aqui no repositório.
