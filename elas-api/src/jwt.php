<?php
// Token JWT (HS256)

function base64url_encode(string $dados): string
{
    return rtrim(strtr(base64_encode($dados), '+/', '-_'), '=');
}

function base64url_decode(string $dados): string
{
    return base64_decode(strtr($dados, '-_', '+/'));
}

function jwt_gerar(array $payload): string
{
    $cfg = config();
    $payload['iat'] = time();
    $payload['exp'] = time() + $cfg['jwt_validade'];

    $cabecalho = base64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $corpo     = base64url_encode(json_encode($payload));
    $assinatura = base64url_encode(hash_hmac('sha256', "$cabecalho.$corpo", $cfg['jwt_segredo'], true));

    return "$cabecalho.$corpo.$assinatura";
}

// null se o token for inválido ou estiver vencido
function jwt_validar(string $token): ?array
{
    $partes = explode('.', $token);
    if (count($partes) !== 3) {
        return null;
    }
    [$cabecalho, $corpo, $assinatura] = $partes;

    $esperada = base64url_encode(hash_hmac('sha256', "$cabecalho.$corpo", config()['jwt_segredo'], true));
    if (!hash_equals($esperada, $assinatura)) {
        return null;
    }

    $payload = json_decode(base64url_decode($corpo), true);
    if (!is_array($payload) || ($payload['exp'] ?? 0) < time()) {
        return null;
    }
    return $payload;
}
