<?php

require_once "../config/database.php";

$id = $_POST["id"] ?? "";

if ($id === "") {
    echo json_encode([
        "status" => false,
        "message" => "ID wajib diisi"
    ]);
    exit;
}

$sql = "DELETE FROM artikel WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode([
        "status" => true,
        "message" => "Artikel berhasil dihapus"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal menghapus artikel"
    ]);
}