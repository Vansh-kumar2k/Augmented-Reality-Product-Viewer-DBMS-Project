CREATE DATABASE IF NOT EXISTS ar_qr_viewer_db;
USE ar_qr_viewer_db;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    image_url VARCHAR(255),
    qr_code VARCHAR(255) UNIQUE NOT NULL,
    model_url VARCHAR(255) -- New column for AR model URL
);

INSERT INTO products (name, description, price, image_url, qr_code, model_url) VALUES
('Laptop', 'Powerful laptop for work and gaming.', 1200.00, 'images/laptop.png', 'QR123ABC', 'models/laptop.glb'),
('Headphones', 'Noise-cancelling over-ear headphones.', 250.00, 'images/headphones.png', 'QR456DEF', 'models/headphones.glb'),
('Smartwatch', 'Fitness tracker with advanced features.', 199.99, 'images/smartwatch.png', 'QR789GHI');

