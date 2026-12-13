const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/api/status', (req, res) => {
    const status = {
        status: 'success',
        message: 'API is running smoothly'
    };
    res.json(status);
});

const products = [
        { id: 1, name: "Iphone 16", brand: "Apple", price: 800000, color: " Green", storage: "256GB" },
        { id: 2, name: "Iphone 12 Pro", brand: "Apple", price: 550000, color: "Blue", storage: "512GB" },
        { id: 3, name: "S24", brand: "Samsung", price: 500000, color: "Grey", storage: "256GB" },
        { id:4, name: "S10", brand: "Samsung", price: 320000, color: "Pink", storage: "512GB" }
]

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
});

app.post('/api/products', (req, res) => {
    const { name, brand, price, color, storage } = req.body;

    if (!name || !brand || !price || !color || !storage) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    
    const newProduct = {
        id: products.length + 1,
        name,
        brand,
        price,
        color,
        storage
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

const product = products[productIndex];
const { name, brand, price, color, storage } = req.body;
if (name) product.name = name;
if (brand) product.brand = brand;
if (price) product.price = price;
if (color) product.color = color;
if (storage) product.storage = storage;

res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    products.splice(productIndex, 1);
    res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});