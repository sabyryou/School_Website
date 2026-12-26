<?php

require_once "../config/database.php";

$judul = $_POST["judul"] ?? "";
$deskripsi = $_POST["deskripsi"] ?? "";
$link = $_POST["link"] ?? "";

if ($judul === "" || $deskripsi === "" || $link === "") {
    echo json_encode([
        "status" => false,
        "message" => "Semua data wajib diisi"
    ]);
    exit;
}

$sql = "INSERT INTO dokumentasi
        (judul, deskripsi, link)
        VALUES (?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sss",
    $judul,
    $deskripsi,
    $link
);

if ($stmt->execute()) {

    echo json_encode([
        "status" => true,
        "message" => "Dokumentasi berhasil ditambahkan",
        "id" => $stmt->insert_id
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Gagal menambahkan dokumentasi"
    ]);

}