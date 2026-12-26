<?php

require_once "../config/database.php";

$id = $_GET["id"] ?? null;

if (!$id) {
    echo json_encode(null);
    exit;
}

$sql = "SELECT * FROM artikel WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();

$artikel = $result->fetch_assoc();

echo json_encode($artikel);