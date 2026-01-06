document.addEventListener('DOMContentLoaded', () => {
    const qrReader = document.getElementById('qr-reader');
    const qrReaderResults = document.getElementById('qr-reader-results');
    const productName = document.getElementById('product-name');
    const productDescription = document.getElementById('product-description');
    const productPrice = document.getElementById('product-price');
    const productImage = document.getElementById('product-image');
    const arButton = document.getElementById('ar-button');
    const arSceneContainer = document.getElementById('ar-scene-container');
    const arProductModel = document.getElementById('ar-product-model');

    let currentModelUrl = '';

    function onScanSuccess(decodedText, decodedResult) {
        qrReaderResults.innerHTML = `<b>QR Code Scanned:</b> ${decodedText}`;
        console.log(`Code matched = ${decodedText}`, decodedResult);
        fetchProductDetails(decodedText);
        html5QrcodeScanner.pause(); // Pause scanner after successful scan
    }

    function onScanFailure(error) {
        // console.warn(`QR Code Scan Error: ${error}`);
    }

    const html5QrcodeScanner = new Html5QrcodeScanner(
        "qr-reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
    );
    html5QrcodeScanner.render(onScanSuccess, onScanFailure);

    async function fetchProductDetails(qrCode) {
        try {
            const response = await fetch(`fetch_product.php?qr_code=${qrCode}`);
            const product = await response.json();

            if (product.error) {
                productName.textContent = "Error";
                productDescription.textContent = product.error;
                productPrice.textContent = "";
                productImage.style.display = "none";
                arButton.style.display = "none";
                currentModelUrl = '';
            } else {
                productName.textContent = product.name;
                productDescription.textContent = product.description;
                productPrice.textContent = `Price: $${parseFloat(product.price).toFixed(2)}`;
                
                if (product.image_url) {
                    productImage.src = product.image_url;
                    productImage.style.display = "block";
                } else {
                    productImage.style.display = "none";
                }

                if (product.model_url) {
                    currentModelUrl = product.model_url;
                    arButton.style.display = "block";
                } else {
                    arButton.style.display = "none";
                    currentModelUrl = '';
                }
            }
        } catch (error) {
            console.error("Error fetching product details:", error);
            productName.textContent = "Error";
            productDescription.textContent = "Failed to fetch product details.";
            productPrice.textContent = "";
            productImage.style.display = "none";
            arButton.style.display = "none";
            currentModelUrl = '';
        }
    }

    arButton.addEventListener('click', () => {
        if (currentModelUrl) {
            // Hide QR scanner and product details
            qrReader.style.display = 'none';
            document.querySelector('.container').style.display = 'none'; // Hide the main container

            // Show AR scene
            arSceneContainer.style.display = 'block';

            // Set the GLB model
            arProductModel.setAttribute('gltf-model', currentModelUrl);

            // You might want to provide a way to exit AR mode
            // For now, let's just assume the user will refresh or navigate back
            console.log('AR experience started with model:', currentModelUrl);
        } else {
            alert('No AR model available for this product.');
        }
    });
});
