<?php

$usuario = exigir_login();

function buscar_config(int $usuarioId): ?array
{
    $stmt = db()->prepare('SELECT * FROM configuracoes WHERE usuario_id = ?');
    $stmt->execute([$usuarioId]);
    $c = $stmt->fetch();
    return $c ? formatar_config($c) : null;
}

// GET config
if ($metodo === 'GET') {
    $config = buscar_config((int) $usuario['id']) ?? [
        'usuario_id'               => (int) $usuario['id'],
        'notificacoes'             => true,
        'modo_escuro'              => false,
        'compartilhar_localizacao' => true,
        'idioma'                   => 'pt-BR',
    ];
    responder(['success' => true, 'data' => $config]);
}

// POST config
if ($metodo === 'POST') {
    $d = corpo();
    if (!isset($d['notificacoes']) || !isset($d['modo_escuro'])) {
        erro('Parâmetros incompletos');
    }

    $existia = buscar_config((int) $usuario['id']) !== null;

    $stmt = db()->prepare(
        'INSERT INTO configuracoes (usuario_id, notificacoes, modo_escuro, compartilhar_localizacao, idioma)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE notificacoes = VALUES(notificacoes), modo_escuro = VALUES(modo_escuro),
                                 compartilhar_localizacao = VALUES(compartilhar_localizacao), idioma = VALUES(idioma)'
    );
    $stmt->execute([
        $usuario['id'],
        $d['notificacoes'] ? 1 : 0,
        $d['modo_escuro'] ? 1 : 0,
        ($d['compartilhar_localizacao'] ?? true) ? 1 : 0,
        $d['idioma'] ?? 'pt-BR',
    ]);

    responder([
        'success' => true,
        'message' => $existia ? 'Configurações atualizadas com sucesso' : 'Configurações criadas com sucesso',
        'data'    => buscar_config((int) $usuario['id']),
    ]);
}
