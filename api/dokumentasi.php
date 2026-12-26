<?php

require_once "../config/database.php";

$sql = "SELECT * FROM dokumentasi ORDER BY tanggal DESC";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);