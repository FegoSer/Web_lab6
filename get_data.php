<?php
header('Content-Type: application/json');

$file_path = 'tabs_data.json';

if (file_exists($file_path)) {
    $data = file_get_contents($file_path);
    
    if ($data !== false && $data !== '') {
        if (json_decode($data) !== null) {
            echo $data;
        } else {
            echo json_encode([]);
        }
    } else {
        echo json_encode([]); 
    }
} else {
    echo json_encode([]); 
}
?>