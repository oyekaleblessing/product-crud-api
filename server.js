const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// In-memory product storage
let products = [];

// 1. CREATE a product
app.post("/products", (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({
            message: "Please provide a valid product name and price."
        });
    }

    const newProduct = {
        id: randomUUID(),
        name,
        price: Number(price)
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

// 2. GET ALL products
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// 3. GET a product by ID
app.get("/products/:id", (req, res) => {
    const product = products.find(
        item => item.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// 4. UPDATE a product
app.put("/products/:id", (req, res) => {
    const { name, price } = req.body;

    const product = products.find(
        item => item.id === req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    if (!name || price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({
            message: "Please provide a valid product name and price."
        });
    }

    product.name = name;
    product.price = Number(price);

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

// 5. DELETE a product
app.delete("/products/:id", (req, res) => {
    const productIndex = products.findIndex(
        item => item.id === req.params.id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});