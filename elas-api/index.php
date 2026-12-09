<?php
// API do E.L.A.S - todas as rotas passam por aqui

require __DIR__ . '/src/helpers.php';
require __DIR__ . '/src/db.php';
require __DIR__ . '/src/jwt.php';

date_default_timezone_set(config()['fuso']);

// libera o acesso do app (CORS)
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization, Accept');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// rota vem do .htaccess (?rota=...) ou de index.php/...
$rota = $_GET['rota'] ?? ($_SERVER['PATH_INFO'] ?? '');
$rota = trim($rota, '/');
if (substr($rota, 0, 4) === 'api/') {
    $rota = substr($rota, 4);
}
$metodo = $_SERVER['REQUEST_METHOD'];
$partes = $rota === '' ? [] : explode('/', $rota);
$recurso = $partes[0] ?? '';

try {
    switch ($recurso) {
        case '':
            responder([
                'message'   => 'Bem-vindo à API E.L.A.S (PHP + MySQL)',
                'version'   => '2.0.0',
                'endpoints' => ['health', 'auth', 'profile', 'config', 'alerts', 'locais-seguros'],
            ]);

        case 'health':
            $banco = 'online';
            try {
                db()->query('SELECT 1');
            } catch (Throwable $e) {
                $banco = 'offline';
            }
            responder([
                'success'   => $banco === 'online',
                'message'   => 'API ELAS está funcionando!',
                'database'  => "MySQL ($banco)",
                'timestamp' => date(DATE_ATOM),
            ], $banco === 'online' ? 200 : 500);

        case 'auth':
            require __DIR__ . '/rotas/auth.php';
            break;
        case 'profile':
            require __DIR__ . '/rotas/perfil.php';
            break;
        case 'config':
            require __DIR__ . '/rotas/configuracoes.php';
            break;
        case 'alerts':
            require __DIR__ . '/rotas/alertas.php';
            break;
        case 'locais-seguros':
            require __DIR__ . '/rotas/locais.php';
            break;
    }

    erro('Rota não encontrada', 404);
} catch (PDOException $e) {
    error_log('[ELAS] ' . $e->getMessage());
    if (in_array((int) $e->getCode(), [1049, 2002, 1045], true)) {
        erro('Não foi possível conectar ao banco. Verifique se o MySQL está ligado no XAMPP, se o banco "elas" foi criado e o usuário/senha em config/config.php.', 500);
    }
    erro('Erro no banco de dados', 500);
} catch (Throwable $e) {
    error_log('[ELAS] ' . $e->getMessage());
    erro('Erro interno do servidor', 500);
}
