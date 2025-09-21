import jwt from "jsonwebtoken";

// Create Access Token
export const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email }, 
    process.env.ACCESS_TOKEN_SECRET, 
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY } // e.g. "1d"
  );
};

// Create Refresh Token
export const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email }, 
    process.env.REFRESH_TOKEN_SECRET, 
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY } // e.g. "10d"
  );
};
