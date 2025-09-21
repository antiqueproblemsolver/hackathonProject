import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";

// GET all users
export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});

// UPDATE USER AVATAR
export const updateUserAvatar = asyncHandler(async (req, res) => {
  try {
    const { userId } = req.params;
    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
      throw new ApiError(400, "Avatar file is required");
    }

    // Upload to cloudinary
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    
    if (!avatar.url) {
      throw new ApiError(400, "Error while uploading avatar");
    }

    // Update user avatar in database
    const user = await User.findByIdAndUpdate(
      userId,
      { avatar: avatar.url },
      { new: true }
    ).select("-password");

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return res
      .status(200)
      .json(new ApiResponse(200, user, "Avatar updated successfully"));
  } catch (error) {
    throw new ApiError(400, error?.message || "Error updating avatar");
  }
});

// GET USER PROFILE BY ID
export const getUserProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  
  const user = await User.findById(userId).select("-password");
  
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User profile retrieved successfully"));
});

export default getUsers;