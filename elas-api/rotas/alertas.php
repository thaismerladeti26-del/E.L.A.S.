<?php

const SQL_ALERTA = 'SELECT a.*, u.nome AS u_nome, u.nome_social AS u_nome_social, u.telefone AS u_telefone
                    FROM alertas a JOIN usuarios u ON u.id = a.usuario_id';

function buscar_alerta(int $id): array
{
    $stmt = db()->prepare(SQL_ALERTA . ' WHERE a.id = ?');
    $stmt->execute([$id]);
    return formatar_alerta($stmt->fetch());
}

function criar_alerta(int $usuarioId, string $medida, array $d): void
{
    $tipo = $d['tipo_alerta'] ?? 'sos';
    if (!in_array($tipo, ['emergencia', 'sos', 'perigo'], true)) {
        erro('tipo_alerta inválido');
    }

    $stmt = db()->prepare(
        'INSERT INTO alertas (usuario_id, tipo_alerta, numero_medida, latitude, longitude, mensagem)
         VALUES (?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $usuarioId, $tipo, $medida,
        (float) $d['latitude'], (float) $d['longitude'],
        (string) ($d['mensagem'] ?? ''),
    ]);
    $alertaId = (int) db()->lastInsertId();

    $stmt = db()->prepare('INSERT INTO localizacoes_usuario (usuario_id, latitude, longitude) VALUES (?, ?, ?)');
    $stmt->execute([$usuarioId, (float) $d['latitude'], (float) $d['longitude']]);

    responder([
        'success' => true,
        'message' => 'Alerta registrado com sucesso',
        'data'    => buscar_alerta($alertaId),
    ], 201);
}

function campos_faltando(array $d, array $campos): void
{
    $faltando = array_values(array_filter($campos, fn($c) => vazio($d[$c] ?? null)));
    if ($faltando) {
        erro('Campos obrigatórios não informados: ' . implode(', ', $faltando));
    }
}

function listar_alertas(array $usuario): void
{
    $limit  = min(max((int) ($_GET['limit'] ?? 50), 1), 200);
    $page   = max((int) ($_GET['page'] ?? 1), 1);
    $offset = ($page - 1) * $limit;

    $where  = ' WHERE a.usuario_id = ?';
    $params = [$usuario['id']];
    if (!empty($_GET['status'])) {
        $where   .= ' AND a.status = ?';
        $params[] = $_GET['status'];
    }

    $stmt = db()->prepare('SELECT COUNT(*) FROM alertas a' . $where);
    $stmt->execute($params);
    $total = (int) $stmt->fetchColumn();

    $stmt = db()->prepare(SQL_ALERTA . $where . " ORDER BY a.criado_em DESC, a.id DESC LIMIT $limit OFFSET $offset");
    $stmt->execute($params);

    responder([
        'success'    => true,
        'data'       => array_map('formatar_alerta', $stmt->fetchAll()),
        'pagination' => ['page' => $page, 'limit' => $limit, 'total' => $total, 'pages' => (int) ceil($total / $limit)],
    ]);
}

function resolver_alerta(int $id, string $coluna, $valor): void
{
    $stmt = db()->prepare("SELECT id FROM alertas WHERE id = ? AND $coluna = ?");
    $stmt->execute([$id, $valor]);
    if (!$stmt->fetch()) {
        erro('Alerta não encontrado', 404);
    }

    db()->prepare("UPDATE alertas SET status = 'resolvido', resolvido_em = NOW() WHERE id = ?")->execute([$id]);
    responder(['success' => true, 'message' => 'Alerta marcado como resolvido', 'data' => buscar_alerta($id)]);
}

$a1 = $partes[1] ?? null;
$a2 = $partes[2] ?? null;

// POST alerts/public - sem login, precisa do usuario_id e do numero_medida
if ($metodo === 'POST' && $a1 === 'public') {
    $d = corpo();
    campos_faltando($d, ['numero_medida', 'latitude', 'longitude', 'usuario_id']);

    $stmt = db()->prepare('SELECT id FROM usuarios WHERE id = ? AND numero_medida = ?');
    $stmt->execute([$d['usuario_id'], $d['numero_medida']]);
    if (!$stmt->fetch()) {
        erro('Usuária ou número da medida não encontrados', 404);
    }
    criar_alerta((int) $d['usuario_id'], (string) $d['numero_medida'], $d);
}

// PUT alerts/{id}/resolve-public - sem login, precisa do numero_medida
if ($metodo === 'PUT' && $a2 === 'resolve-public') {
    $medida = corpo()['numero_medida'] ?? '';
    if ($medida === '') {
        erro('Informe o numero_medida');
    }
    resolver_alerta((int) $a1, 'numero_medida', $medida);
}

// as rotas abaixo precisam de login
$usuario = exigir_login();

// POST alerts
if ($metodo === 'POST' && $a1 === null) {
    $d = corpo();
    campos_faltando($d, ['latitude', 'longitude']);
    criar_alerta((int) $usuario['id'], $usuario['numero_medida'], $d);
}

// GET alerts e alerts/user
if ($metodo === 'GET' && ($a1 === null || ($a1 === 'user' && $a2 === null))) {
    listar_alertas($usuario);
}

// GET alerts/user/{id}
if ($metodo === 'GET' && $a1 === 'user' && $a2 !== null) {
    if ((string) $a2 !== (string) $usuario['id']) {
        erro('Acesso negado', 403);
    }
    listar_alertas($usuario);
}

// PUT alerts/{id}/resolve
if ($metodo === 'PUT' && $a2 === 'resolve') {
    resolver_alerta((int) $a1, 'usuario_id', $usuario['id']);
}
