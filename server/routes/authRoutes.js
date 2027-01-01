import express from "express";
import {registerUser, loginUser} from "../controller/authController.js";
import {protect } from "../middleware/authMiddleware.js";


const router = express.Router(); 

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        message: "Protected route accessed successfully",
        user : req.user
    });
});

export default router;