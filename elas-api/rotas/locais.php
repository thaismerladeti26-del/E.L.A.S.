<?php

if ($metodo !== 'GET') {
    erro('Rota não encontrada', 404);
}

// distância em km (Haversine)
function distancia_km(float $lat1, float $lon1, float $lat2, float $lon2): float
{
    $r = 6371;
    $dLat = deg2rad($lat2 - $lat1);
    $dLon = deg2rad($lon2 - $lon1);
    $a = sin($dLat / 2) ** 2 + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($dLon / 2) ** 2;
    return $r * 2 * atan2(sqrt($a), sqrt(1 - $a));
}

$acao = $partes[1] ?? null;

// GET locais-seguros
if ($acao === null) {
    $locais = db()->query('SELECT * FROM locais_seguros WHERE ativo = 1 ORDER BY nome')->fetchAll();
    responder(['success' => true, 'data' => array_map('formatar_local', $locais)]);
}

// GET locais-seguros/proximos?latitude=&longitude=&raio=
if ($acao === 'proximos') {
    if (!is_numeric($_GET['latitude'] ?? null) || !is_numeric($_GET['longitude'] ?? null)) {
        erro('Informe latitude e longitude');
    }
    $lat  = (float) $_GET['latitude'];
    $lon  = (float) $_GET['longitude'];
    $raio = (float) ($_GET['raio'] ?? 10) ?: 10;

    $locais = array_map('formatar_local', db()->query('SELECT * FROM locais_seguros WHERE ativo = 1')->fetchAll());
    foreach ($locais as &$l) {
        $l['distancia'] = distancia_km($lat, $lon, $l['latitude'], $l['longitude']);
    }
    unset($l);

    $proximos = array_values(array_filter($locais, fn($l) => $l['distancia'] <= $raio));
    usort($proximos, fn($a, $b) => $a['distancia'] <=> $b['distancia']);
    responder(['success' => true, 'data' => $proximos]);
}

// GET locais-seguros/categoria/{categoria}
if ($acao === 'categoria' && isset($partes[2])) {
    $stmt = db()->prepare('SELECT * FROM locais_seguros WHERE ativo = 1 AND categoria = ? ORDER BY nome');
    $stmt->execute([$partes[2]]);
    responder(['success' => true, 'data' => array_map('formatar_local', $stmt->fetchAll())]);
}
