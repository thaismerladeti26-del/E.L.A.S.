<?php

function config(): array
{
    static $cfg = null;
    if ($cfg === null) {
        $cfg = require __DIR__ . '/../config/config.php';
    }
    return $cfg;
}

function responder(array $dados, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION);
    exit;
}

function erro(string $mensagem, int $status = 400): void
{
    responder(['success' => false, 'message' => $mensagem], $status);
}

function corpo(): array
{
    static $dados = null;
    if ($dados === null) {
        $dados = json_decode(file_get_contents('php://input'), true);
        if (!is_array($dados)) {
            $dados = $_POST ?: [];
        }
    }
    return $dados;
}

function so_digitos($valor): string
{
    return preg_replace('/\D/', '', (string) ($valor ?? ''));
}

function vazio($valor): bool
{
    return $valor === null || (is_string($valor) && trim($valor) === '');
}

// data do banco no formato ISO
function data_iso(?string $data): ?string
{
    if ($data === null) {
        return null;
    }
    return (new DateTime($data, new DateTimeZone(config()['fuso'])))->format(DateTime::ATOM);
}

// deixa os registros no formato que o app usa

function formatar_usuario(array $u): array
{
    unset($u['senha']);
    $u['id']    = (int) $u['id'];
    $u['ativo'] = (bool) $u['ativo'];
    $u['criado_em']     = data_iso($u['criado_em']);
    $u['atualizado_em'] = data_iso($u['atualizado_em']);
    return $u;
}

function formatar_config(array $c): array
{
    foreach (['id', 'usuario_id'] as $k) {
        if (isset($c[$k])) $c[$k] = (int) $c[$k];
    }
    foreach (['notificacoes', 'modo_escuro', 'compartilhar_localizacao'] as $k) {
        $c[$k] = (bool) $c[$k];
    }
    foreach (['criado_em', 'atualizado_em'] as $k) {
        if (isset($c[$k])) $c[$k] = data_iso($c[$k]);
    }
    return $c;
}

function formatar_local(array $l): array
{
    $l['id']        = (int) $l['id'];
    $l['latitude']  = (float) $l['latitude'];
    $l['longitude'] = (float) $l['longitude'];
    $l['ativo']     = (bool) $l['ativo'];
    $l['criado_em'] = data_iso($l['criado_em']);
    return $l;
}

function formatar_alerta(array $a): array
{
    $alerta = [
        'id'            => (int) $a['id'],
        'usuario_id'    => (int) $a['usuario_id'],
        'tipo_alerta'   => $a['tipo_alerta'],
        'numero_medida' => $a['numero_medida'],
        'latitude'      => (float) $a['latitude'],
        'longitude'     => (float) $a['longitude'],
        'mensagem'      => $a['mensagem'],
        'status'        => $a['status'],
        'criado_em'     => data_iso($a['criado_em']),
        'resolvido_em'  => data_iso($a['resolvido_em']),
    ];
    if (array_key_exists('u_nome', $a)) {
        $alerta['usuario'] = [
            'nome'        => $a['u_nome'],
            'nome_social' => $a['u_nome_social'],
            'telefone'    => $a['u_telefone'],
        ];
    }
    return $alerta;
}

// Login

function token_da_requisicao(): ?string
{
    $cabecalho = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? null;

    if (!$cabecalho && function_exists('apache_request_headers')) {
        foreach (apache_request_headers() as $nome => $valor) {
            if (strtolower($nome) === 'authorization') {
                $cabecalho = $valor;
            }
        }
    }

    if ($cabecalho && preg_match('/Bearer\s+(\S+)/i', $cabecalho, $m)) {
        return $m[1];
    }
    return null;
}

// retorna a usuária do token ou para com erro 401
function exigir_login(): array
{
    $token = token_da_requisicao();
    if (!$token) {
        erro('Token de acesso não fornecido', 401);
    }

    $payload = jwt_validar($token);
    if (!$payload || empty($payload['userId'])) {
        erro('Sessão expirada ou token inválido. Faça login novamente.', 401);
    }

    $stmt = db()->prepare('SELECT * FROM usuarios WHERE id = ?');
    $stmt->execute([$payload['userId']]);
    $usuario = $stmt->fetch();

    if (!$usuario || !$usuario['ativo']) {
        erro('Token inválido', 401);
    }
    return $usuario;
}
