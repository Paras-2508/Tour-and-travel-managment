const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try{
        // Get token form header
        const authHeader = req.headers["authorization"];
         
        if(!authHeader){
            return res.status(401).json({message: "No token provided"});
        }

       

        // Token fromat : "Bearer <token>""
        const token = authHeader.split(" ")[1];
        if(!token){
            return res.status(401).json({message: "Invalid token formate"});
        }

        // Varify token
        const decode = jwt.verify(token, process.env.JWT_SECRET||"your_jwt_secret");
        req.user = decode;
        next();
    }catch(error){
        return res.status(401).json({message: "Unautharized", error: error.message});
    } 
};

module.exports = authMiddleware;