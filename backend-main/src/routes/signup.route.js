import express from "express";
import bcrypt from "bcryptjs";
import {User} from "../models/user.model.js"; 

const router = express.Router();

// ------------------- SIGNUP ROUTE -------------------
router.post("/", async (req, res) => {
  try {
  const { userName, fullName, email, password, userBio } = req.body;

    // fields check karo
    if (!userName || !email || !password) {
      return res.status(400).json({ message: "Sab fields zaroori hain" });
    }

    // user already hai?
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Ye email already register hai" });
    }

    // password hash
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // user create
 const newUser = new User({
  userName,
  fullName,
  email,
  userBio,
  password: hashedPassword
});


    await newUser.save();

    res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        username: newUser.userName,
        email: newUser.email,
      },
    });
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
