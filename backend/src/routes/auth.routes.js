import { Router } from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../middleware/auth.middleware.js";
import dotenv from "dotenv";
// import { SECRET } from "../config/env.js";


dotenv.config();

const router = Router();
const users = [];
const SECRET = "supersecretkey";


//Sign up
router.post("/signup", (req, res) => {
    const { email, password } = req.body;

    if (users.find(u => u.email === email)) {
        return (res.status(400).json({message: "User already exists"}));
    }

    users.push({ email, password });
    res.json({message: "Signup successful"});
    console.log(users);
    console.log("Signup endpoint hit");
})

//Login
router.post("/login", (req, res) => {
    console.log("JWT SECRET:", SECRET);

    const { email, password } = req.body;

    const user = users.find( u => u.email === email && u.password === password);

    if (!user) {
        res.status(401).json({message: "Invalid credentials"});
    }

    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
    res.json({ token });
    console.log("Login endpoint hit");
})

//Protected
router.get("/dashboard", authMiddleware(SECRET), (req, res) => {
    res.json({message: `Welcome, ${req.user.email}`});
})

export default router;