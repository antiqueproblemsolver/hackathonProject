import { Router } from "express";
import { getUsers, updateUserAvatar, getUserProfile } from "../controllers/user.controller.js";
import { User } from "../models/user.model.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

// GET all users
router.get("/", getUsers);


// ------------------- VIEW PROFILE BY USERNAME -------------------
router.get("/profile/:username", async (req, res) => {
  try {
    const user = await User.findOne({ userName: req.params.username }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("Profile Load Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------- UPDATE USER AVATAR -------------------
router.patch("/avatar/:username", upload.single("avatar"), updateUserAvatar);

export default router;