<?php
// Configuração do banco (padrão do XAMPP: root sem senha)

return [
    'db' => [
        'host'    => 'localhost',
        'porta'   => 3306,
        'banco'   => 'elas',
        'usuario' => 'root',
        'senha'   => '',
    ],

    // trocar por qualquer texto grande
    'jwt_segredo' => 'troque_esta_chave_secreta_elas',

    // 7 dias
    'jwt_validade' => 7 * 24 * 60 * 60,

    'fuso' => 'America/Sao_Paulo',
];
