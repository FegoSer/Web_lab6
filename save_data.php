<?php
header('Content-Type: application/json');

$file_path = 'tabs_data.json';

$input = file_get_contents('php://input');
$data = json_decode($input, true);

$response = ['success' => false, 'message' => ''];

if (isset($data['tabs']) && is_array($data['tabs'])) {

    $json_data = json_encode($data['tabs'], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

    if (file_put_contents($file_path, $json_data) !== false) {
        $response['success'] = true;
        $response['message'] = 'Дані успішно збережено.';
    } else {
        $response['message'] = 'Помилка: Не вдалося записати файл. Перевірте права доступу (' . $file_path . ').';
    }
} else {
    $response['message'] = 'Помилка: Некоректні вхідні дані.';
}

echo json_encode($response);
?>