<?php

require '../config/bootstrap.php';

if (isset($_GET['all'])) {
    $parables = $db->q('SELECT id, name FROM `parables` WHERE `id` > 4 AND `status` = "processed"');
    $response = [
        'status'     => 'success',
        'parables'    => $parables
    ];
    header("Content-type: application/json");
    echo json_encode($response);
    exit;
}

else if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $parable = $db->row('SELECT * FROM `parables` WHERE `id` = ?', $id);
}

else {
    $last = isset($_GET['last']) ? $_GET['last'] : false;
    
    $parable = null;
    
    if ($last) {
        $parable = $db->row('SELECT * FROM `parables` WHERE `id` > ?', $last);
    }
    
    if (!$parable) {
        $parable = $db->row('SELECT * FROM `parables` WHERE `name` = "Parable Radio"');
    }
}

// if we have a parable to share
if ($parable) {

    // select a random background image
    $background = $db->row('SELECT * FROM `backgrounds` ORDER BY RAND()');

    $response = [
        'status'     => 'success',
        'parable'    => $parable,
        'background' => $background
    ];

}
else {
    $response = ['status' => 'error'];
}

header("Content-type: application/json");

echo json_encode($response);
