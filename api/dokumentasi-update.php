<?php

require_once "../config/database.php";

$id = $_POST["id"] ?? "";
$judul = $_POST["judul"] ?? "";
$deskripsi = $_POST["deskripsi"] ?? "";
$link = $_POST["link"] ?? "";

if (
    $id === "" ||
    $judul === "" ||
    $deskripsi === "" ||
    $link === ""
) {
    echo json_encode([
        "status" => false,
        "message" => "Semua data wajib diisi"
    ]);
    exit;
}

$sql = "UPDATE dokumentasi
        SET judul = ?,
            deskripsi = ?,
            link = ?
        WHERE id = ?";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssi",
    $judul,
    $deskripsi,
    $link,
    $id
);

if ($stmt->execute()) {

    echo json_encode([
        "status" => true,
        "message" => "Dokumentasi berhasil diperbarui"
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Gagal memperbarui dokumentasi"
    ]);

}