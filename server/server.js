import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js"

dotenv.config();
const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to ShopSphere")
})

app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async() =>{
    await connectDB();
    app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
})
}

startServer();