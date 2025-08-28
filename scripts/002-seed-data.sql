-- Insert sample products
INSERT OR REPLACE INTO products (id, name, description, category, price, quantity, sku, supplier, min_stock, thumbnail) VALUES
('1', 'Wireless Headphones', 'High-quality wireless headphones with noise cancellation', 'Electronics', 199.99, 25, 'WH-001', 'TechCorp', 5, '/placeholder.svg?height=100&width=100'),
('2', 'Office Chair', 'Ergonomic office chair with lumbar support', 'Furniture', 299.99, 12, 'OC-002', 'FurniturePlus', 3, '/placeholder.svg?height=100&width=100'),
('3', 'Coffee Beans', 'Premium arabica coffee beans, 1kg bag', 'Food & Beverage', 24.99, 50, 'CB-003', 'CoffeeCo', 10, '/placeholder.svg?height=100&width=100'),
('4', 'Laptop Stand', 'Adjustable aluminum laptop stand', 'Electronics', 79.99, 18, 'LS-004', 'TechCorp', 5, '/placeholder.svg?height=100&width=100'),
('5', 'Desk Lamp', 'LED desk lamp with adjustable brightness', 'Electronics', 45.99, 30, 'DL-005', 'LightTech', 8, '/placeholder.svg?height=100&width=100');

-- Insert default user (username: user, password: 123)
INSERT OR REPLACE INTO users (id, username, password_hash, email, role) VALUES
('user-1', 'user', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user@example.com', 'admin');

-- Insert default settings
INSERT OR REPLACE INTO settings (key, value) VALUES
('company_name', 'My Stock Manager'),
('currency', 'USD'),
('tax_rate', '10'),
('low_stock_threshold', '5'),
('theme', 'light'),
('status_colors', '{"inStock":"#10b981","lowStock":"#f59e0b","outOfStock":"#ef4444"}');
