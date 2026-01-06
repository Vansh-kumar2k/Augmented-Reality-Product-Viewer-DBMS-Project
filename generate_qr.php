<?php
include 'lib/phpqrcode/qrlib.php';

$baseURL = "http://localhost/ar_qr_viewer"; // Adjust this to your project's URL

if (isset($_GET['qr_code'])) {
    $qr_code_value = $_GET['qr_code'];
    $productURL = $baseURL . '/fetch_product.php?qr_code=' . $qr_code_value;
    $filename = 'qr_codes/' . $qr_code_value . '.png';

    QRcode::png($productURL, $filename, QR_ECLEVEL_L, 4);
    echo "QR Code generated and saved to " . $filename;
} else {
    echo "QR code parameter missing. Example: generate_qr.php?qr_code=QR123ABC";
}
?>
