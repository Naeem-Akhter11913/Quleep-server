const Product = require('../schema/product.schema');

const createProduct = async (req, res) => {
    const { name, category, price, image, description, modelUrl } = req.body;

    try {
        // Check required fields
        if (!name || !category || !price || !image || !description || !modelUrl) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // Create product
        const newProduct = new Product({
            name,
            category,
            price,
            image,
            description,
            modelUrl,
        });

        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product: newProduct,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            products,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


module.exports = { createProduct, getAllProducts };
