const {User} = require("../models");
// controllers/userController.js

// Sample function to get all users
exports.getUsers = (req, res) => {
  res.json([{ id: 1, name: "Paras" }, { id: 2, name: "Manish" }]);
};

// Sample function to create a new user

exports.createUser = async(req, res) => {
  try{
    const{ name , email , password} = req.body;

    // if user is existing
    const existingUser = await User.findOne({where:{email}});
     if(existingUser){
       return res.status(400).json({message: 'User already exist'});
     }

    // Create user
    const user= await User.create({name , email, password});
    if(user){
      return res.status(201).json({message: "User created successfully", user});
    }

  }catch(error) {
        console.error(error);
        res.status(500).json({message: "Server error"});
  }
};
