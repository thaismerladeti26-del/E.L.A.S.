<?php

$usuario = exigir_login();
$id = $partes[1] ?? null;

// GET profile e profile/{id}
if ($metodo === 'GET') {
    if ($id === null) {
        responder(['success' => true, 'user' => formatar_usuario($usuario)]);
    }

    $stmt = db()->prepare('SELECT * FROM usuarios WHERE id = ?');
    $stmt->execute([$id]);
    $outro = $stmt->fetch();
    if (!$outro) {
        erro('Usuário não encontrado', 404);
    }
    responder(['success' => true, 'user' => formatar_usuario($outro)]);
}

// PUT profile
if ($metodo === 'PUT' && $id === null) {
    $d = corpo();
    $nome     = trim((string) ($d['nome'] ?? ''));
    $social   = trim((string) ($d['nome_social'] ?? ''));
    $telefone = so_digitos($d['telefone'] ?? '');

    if ($nome === '' || $telefone === '') {
        erro('Dados incompletos');
    }

    try {
        $stmt = db()->prepare('UPDATE usuarios SET nome = ?, nome_social = ?, telefone = ? WHERE id = ?');
        $stmt->execute([$nome, $social, $telefone, $usuario['id']]);
    } catch (PDOException $e) {
        if ($e->getCode() == 23000) {
            erro('Telefone já cadastrado para outra usuária', 409);
        }
        throw $e;
    }

    $stmt = db()->prepare('SELECT * FROM usuarios WHERE id = ?');
    $stmt->execute([$usuario['id']]);
    responder([
        'success' => true,
        'message' => 'Perfil atualizado com sucesso',
        'user'    => formatar_usuario($stmt->fetch()),
    ]);
}
