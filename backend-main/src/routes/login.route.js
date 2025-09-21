import express from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

const router = express.Router();

// ------------------- LOGIN ROUTE -------------------
router.post("", async (req, res) => {
  try {
    const { email, password } = req.body;

    // sab se pehle user check karo
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User nahi mila" });

    // password match check karo
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Galat email ya password" });

    // tokens banao
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // response bhejo
    res.json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.userName,
        email: user.email,
      },
      accessToken,
      refreshToken,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
