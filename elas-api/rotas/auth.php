<?php

$acao = $partes[1] ?? '';
$d = corpo();

// POST auth/register
if ($acao === 'register' && $metodo === 'POST') {
    $nome     = trim((string) ($d['nome'] ?? ''));
    $cpf      = so_digitos($d['cpf'] ?? '');
    $telefone = so_digitos($d['telefone'] ?? '');
    $medida   = trim((string) ($d['numeroMedida'] ?? ''));
    $senha    = (string) ($d['senha'] ?? '');
    $email    = trim((string) ($d['email'] ?? '')) ?: null;

    if ($nome === '' || $cpf === '' || $telefone === '' || $medida === '' || $senha === '') {
        erro('Dados obrigatórios incompletos');
    }
    if (strlen($cpf) !== 11) {
        erro('CPF deve ter 11 dígitos');
    }
    if (strlen($senha) < 6) {
        erro('A senha deve ter pelo menos 6 caracteres');
    }
    if ($email !== null && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        erro('E-mail inválido');
    }

    $stmt = db()->prepare('SELECT id FROM usuarios WHERE cpf = ? OR telefone = ? OR numero_medida = ? LIMIT 1');
    $stmt->execute([$cpf, $telefone, $medida]);
    if ($stmt->fetch()) {
        erro('CPF, telefone ou número da medida já cadastrado', 409);
    }

    try {
        $stmt = db()->prepare(
            'INSERT INTO usuarios (nome, nome_social, cpf, telefone, email, cuidador, numero_medida, senha)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $nome,
            trim((string) ($d['nomeSocial'] ?? '')),
            $cpf,
            $telefone,
            $email,
            trim((string) ($d['cuidador'] ?? '')),
            $medida,
            password_hash($senha, PASSWORD_BCRYPT, ['cost' => 12]),
        ]);
    } catch (PDOException $e) {
        if ($e->getCode() == 23000) {
            erro('Dados já cadastrados (CPF, telefone, e-mail ou medida)', 409);
        }
        throw $e;
    }

    $stmt = db()->prepare('SELECT * FROM usuarios WHERE id = ?');
    $stmt->execute([db()->lastInsertId()]);

    responder([
        'success' => true,
        'message' => 'Cadastro realizado com sucesso',
        'user'    => formatar_usuario($stmt->fetch()),
    ], 201);
}

// POST auth/login - usuario pode ser o CPF ou o número da medida
if ($acao === 'login' && $metodo === 'POST') {
    $login = trim((string) ($d['usuario'] ?? ''));
    $senha = (string) ($d['senha'] ?? '');

    if ($login === '' || $senha === '') {
        erro('Usuário e senha são obrigatórios');
    }

    $cpf = so_digitos($login);
    $stmt = db()->prepare('SELECT * FROM usuarios WHERE numero_medida = ? OR (cpf = ? AND LENGTH(?) = 11) LIMIT 1');
    $stmt->execute([$login, $cpf, $cpf]);
    $usuario = $stmt->fetch();

    if (!$usuario || !$usuario['ativo'] || !password_verify($senha, $usuario['senha'])) {
        erro('CPF ou senha incorretos', 401);
    }

    $stmt = db()->prepare('INSERT INTO acessos (usuario_id, ip, user_agent) VALUES (?, ?, ?)');
    $stmt->execute([$usuario['id'], $_SERVER['REMOTE_ADDR'] ?? null, $_SERVER['HTTP_USER_AGENT'] ?? null]);

    responder([
        'success' => true,
        'message' => 'Login efetuado com sucesso!',
        'token'   => jwt_gerar(['userId' => (int) $usuario['id']]),
        'user'    => formatar_usuario($usuario),
    ]);
}

// POST auth/forgot-password
if ($acao === 'forgot-password' && $metodo === 'POST') {
    $email = trim((string) ($d['email'] ?? ''));
    if ($email === '') {
        erro('Email não informado');
    }

    $stmt = db()->prepare('SELECT id FROM usuarios WHERE email = ?');
    $stmt->execute([$email]);
    if (!$stmt->fetch()) {
        erro('Nenhum usuário encontrado com este email', 404);
    }

    // TODO: enviar o e-mail de verdade
    responder(['success' => true, 'message' => "Um email de recuperação foi enviado para $email"]);
}

// POST auth/change-password
if ($acao === 'change-password' && $metodo === 'POST') {
    $usuario = exigir_login();
    $atual = (string) ($d['senha_atual'] ?? '');
    $nova  = (string) ($d['nova_senha'] ?? '');

    if ($atual === '' || $nova === '') {
        erro('Informe a senha atual e a nova senha');
    }
    if (strlen($nova) < 6) {
        erro('A nova senha deve ter pelo menos 6 caracteres');
    }
    if (!password_verify($atual, $usuario['senha'])) {
        erro('Senha atual incorreta', 401);
    }

    $stmt = db()->prepare('UPDATE usuarios SET senha = ? WHERE id = ?');
    $stmt->execute([password_hash($nova, PASSWORD_BCRYPT, ['cost' => 12]), $usuario['id']]);

    responder(['success' => true, 'message' => 'Senha alterada com sucesso']);
}
