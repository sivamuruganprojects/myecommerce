CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    stock_quantity INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price, category, stock_quantity) VALUES
('Laptop', 'High-performance laptop with 16GB RAM and 512GB SSD', 999.99, 'Electronics', 15),
('Smartphone', 'Latest smartphone with 128GB storage and triple camera', 699.99, 'Electronics', 30),
('Headphones', 'Wireless noise-cancelling headphones', 249.99, 'Electronics', 50),
('Coffee Maker', 'Automatic drip coffee maker with timer', 89.99, 'Appliances', 25),
('Desk Chair', 'Ergonomic office chair with lumbar support', 199.99, 'Furniture', 10),
('Running Shoes', 'Lightweight running shoes for men', 79.99, 'Footwear', 40),
('Backpack', 'Water-resistant backpack with laptop compartment', 49.99, 'Accessories', 60),
('Water Bottle', 'Insulated stainless steel water bottle', 29.99, 'Accessories', 100),
('Book', 'Bestselling fiction novel', 14.99, 'Books', 75),
('Yoga Mat', 'Non-slip yoga mat with carrying strap', 34.99, 'Fitness', 35);
