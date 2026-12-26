<?php

require_once "../config/database.php";

$id = $_POST["id"] ?? "";
$judul = $_POST["judul"] ?? "";
$isi = $_POST["isi"] ?? "";

if ($id === "" || $judul === "" || $isi === "") {
    echo json_encode([
        "status" => false,
        "message" => "ID, judul, dan isi wajib diisi"
    ]);
    exit;
}

$sql = "UPDATE artikel 
        SET judul = ?, isi = ?
        WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssi", $judul, $isi, $id);

if ($stmt->execute()) {
    echo json_encode([
        "status" => true,
        "message" => "Artikel berhasil diperbarui"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Gagal memperbarui artikel"
    ]);
}