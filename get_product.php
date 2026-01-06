<?php
header("Content-Type: application/json");

$db_host = "sql306.infinityfree.com";
$db_user = "if0_38671291";
$db_pass = "rD8WDUTQiw";
$db_name = "if0_38671291_ar_database";

$conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
if ($conn->connect_error) {
    die(json_encode(["error" => "DB connection failed"]));
}

if (!isset($_GET['id'])) {
    echo json_encode(["error" => "No product ID"]);
    exit;
}

$id = intval($_GET['id']);
$result = $conn->query("SELECT * FROM products WHERE id=$id");

if ($result->num_rows == 0) {
    echo json_encode(["error" => "Product not found"]);
    exit;
}

$p = $result->fetch_assoc();

echo json_encode([
  "name" => $p["name"],
  "description" => $p["description"],
  "price" => $p["price"],
  "image_url" => "product_images/".$p["image_url"],
  "model_url" => "models/".$p["model_url"]
]);
?>
