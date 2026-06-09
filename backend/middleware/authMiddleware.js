const jwt = require("jsonwebtoken");

/**
 * Middleware to protect routes
 * - Checks if JWT token is present
 * - Verifies token
 * - Allows access if valid
 */
const protect = (req, res, next) => {
  let token;

  // Check Authorization header for Bearer token
  if(
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ){
    token = req.headers.authorization.split(" ")[1];
  }

  //If no token provided
  if(!token){
    return res.status(401).json({
        message: "Not authorized, no token ",
    });
  }
  try{
      // Verify token using secret key
      const decoded = jwt.verify(token,process.env.JWT_SECRET);

      //Attach user data to request object
      req.user = decoded;
      
      next();
  }catch(error){
    return res.status(401).json({
        message: "Token invalid or expired",
    });
  }
};

module.exports = protect;
