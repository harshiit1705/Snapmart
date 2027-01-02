import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, brand, image, stock } = req.body;

        const product = await Product.create({
            name, description, price, category, brand, image, stock
        });

        return res.status(200).json({
            message: "Product created successfully", product
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create product",
            error: error.message
        });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const { search, category } = req.query;
        const filter = {};

        if(search){
            filter.name = {
                $regex: search,
                $options: "i" 
            }
        };

        if(category){
            filter.category = category
        };

        const products = await Product.find(filter);

        return res.status(200).json({
            message: "Product fetched successfully",
            totalProducts: products.length,
            products
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        })
    }
}
 
export const getProductById = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product fetched successfully",
            product
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch product",
            error : error.message
        });
    }
};

export const updateProduct = async(req, res) => {
    try {
        const productId = req.params.id;
        const updateData = req.body;
        const product = await Product.findByIdAndUpdate( productId, updateData, { new : true, runValidators : true} );

        if(!product){
            return res.status(404).json(
                {message : "Product not found"}
            )
        };

        return res.status(200).json({
            message : "Product updated successfully",
            product
        })
    } catch (error) {
        return res.status(500).json({
            message : "failed to update product",
            error : error.message
        });
    };
}

export const deleteProduct = async(req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findByIdAndDelete(id);

        if(!product){
            return res.status(404).json({
                message : "product not found"
            });
        }
        return res.status(200).json({
            message : "product is successfully deleted."
        });
    } catch (error) {
        return res.status(500).json({
            message : "failed to delete a product",
            error : error.message
        });
    }
};