<?php

require_once "../config/database.php";

$judul = $_POST["judul"] ?? "";
$isi = $_POST["isi"] ?? "";

if ($judul === "" || $isi === "") {
    echo json_encode([
        "status" => false,
        "message" => "Judul dan isi wajib diisi"
    ]);
    exit;
}

$sql = "INSERT INTO artikel (judul, isi) VALUES (?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param("ss", $judul, $isi);

if ($stmt->execute()) {

    echo json_encode([
        "status" => true,
        "message" => "Artikel berhasil ditambahkan",
        "id" => $stmt->insert_id
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Gagal menambahkan artikel"
    ]);

}