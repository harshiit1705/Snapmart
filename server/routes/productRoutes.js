import express from "express";
import { createProduct, getAllProducts, getProductById, updateProduct } from "../controller/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/:id", protect, adminOnly, updateProduct);

export default router;