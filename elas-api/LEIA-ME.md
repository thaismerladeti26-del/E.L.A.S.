# E.L.A.S - API em PHP

API do aplicativo E.L.A.S. Roda no Apache do XAMPP e grava os dados no MySQL do XAMPP. Não precisa instalar nada além do XAMPP.

## Instalação

1. Copiar a pasta `elas-api` para `C:\xampp\htdocs\`.
2. Ligar o Apache e o MySQL no XAMPP Control Panel.
3. Abrir http://localhost/phpmyadmin, ir na aba Importar e importar o arquivo `database/elas_mysql.sql`. Isso só deve ser feito uma vez, porque o script apaga as tabelas antes de criar.
4. Abrir http://localhost/elas-api/api/health para testar. Tem que aparecer "MySQL (online)".

Se o MySQL tiver senha ou usar outra porta, é só alterar o `config/config.php`.

## Pastas

- `index.php`: recebe as requisições e chama a rota certa
- `config/config.php`: dados de acesso ao banco
- `src/`: conexão com o banco, token de login e funções de apoio
- `rotas/`: um arquivo para cada parte da API (login, perfil, configurações, alertas e locais)
- `database/elas_mysql.sql`: script do banco

## Rotas

Todas começam com `http://IP-DO-COMPUTADOR/elas-api/api/`.

Sem login:

- `GET health`
- `POST auth/register`
- `POST auth/login`
- `POST auth/forgot-password`
- `POST alerts/public`
- `GET locais-seguros`
- `GET locais-seguros/proximos?latitude=...&longitude=...&raio=10`
- `GET locais-seguros/categoria/{categoria}`

Com login (enviar o token no cabeçalho `Authorization: Bearer <token>`):

- `POST auth/change-password`
- `GET profile` e `PUT profile`
- `GET config` e `POST config`
- `POST alerts`
- `GET alerts` ou `GET alerts/user`
- `PUT alerts/{id}/resolve`

Se o `.htaccess` não funcionar no Apache, as mesmas rotas também respondem em `http://IP-DO-COMPUTADOR/elas-api/index.php/<rota>`.
