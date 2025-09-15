//routes/authroutes.js
const express = require("express");
const router = express.Router();
const authcontroller = require("../controllers/authController");

//Routes
router.post("/register", authcontroller.register);

router.post("/login", authcontroller.login);


module.exports=router;