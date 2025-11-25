const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const authMiddleware = (req, res, next) => {
  let token;

  // Get token from cookie or Authorization header
  // if (req.cookies && req.cookies.token) {
  //   token = req.cookies.token;
  // } else
    if (   
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  console.log('enter')

  if (!token) {
    return res.status(401).json({ message: "Unauthorized, token missing" });
  }
  console.log('enter work')
  console.log('enter token', token)

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach decoded payload to req.user
  console.log('enter jwt')

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
