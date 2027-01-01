import express from "express";
import {registerUser, loginUser} from "../controller/authController.js";
import {protect } from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router(); 

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        message: "Protected route accessed successfully",
        user : req.user
    });
});
router.get("/admin-test", protect, adminOnly, (req, res) => {
    res.status(200).json({
        message: "Welcome Admin. Access Granted",
    });
});

export default router;