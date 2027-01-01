import Product from "../models/Product.js";

export const createProduct = async(req, res) => {
    try {
        const { name, description, price, category, brand, image, stock } = req.body;
        
        const product = await Product.create({
            name, description, price, category, brand, image, stock
        });

        return res.status(200).json({
            message : "Product created successfully", product
        });

    } catch (error) {
        return res.status(500).json({
            message : "Failed to create product",
            error : error.message
        });
    }
};