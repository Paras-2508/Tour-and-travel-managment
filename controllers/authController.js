const {User} = require('../models');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res)=> {
    try{
        console.log(req.body,"body--")

        const{ email, } = req.body;

        // Check if user already exist
        const existingUser = await User.findOne({where:{email}});
        if(existingUser){
            return res.status(400).json({message: 'User already exist'});
        }
        
        // Create new user
        const user = await User.create(req.body);
        
        res.status(201).json({message: 'User registered successfully',user});
        
    }catch(error){
        console.error('Register error',error);
        res.status(500).json({message: 'server error'});
    }
};

// Secret key for JWT
const JWT_SECRET= "your_jwt_secret";

exports.login = async(req, res)=> {
    try{
      console.log(req.body,"body--");
        const{ email , password } = req.body;
        
        // Find user by mail
        const user= await User.findOne({where: {email}});
        console.log(user,"user")
        if(!user){
            return res.status(404).json({message: "User not found"});
        }
         
        // Comapre password
        const isMatch= await bcrypt.compare(password, user.password);
        
        if(!isMatch){
            return res.status(401).json({message: "Invalid credantial"});
        }

        // Genrate JWT
        const token= jwt.sign(
            {id: user.id, email: user.email},
            JWT_SECRET,
            {expiresIn: "12h"}
        );

        // Update loginStatus
        user.loginStatus = "1";
        await user.save();

        // Send response
        res.json({
            message: "Login successfull",token,
            user:{
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                status: user.status
            }
        });
    }catch(error) {
        console.error(error);
        res.status(500).json({message: "Server error"});
    }
};