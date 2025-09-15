// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

// Routes
router.get("/get", userController.getUsers);
router.post("/create", userController.createUser);
router.get("/profile", authMiddleware, (req, res)=>{
    res.json({message: "Welcome", user: req.user});
});

module.exports = router;
