import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    postTitle: {
      type: String,
      required: true,
      trim: true,
    },
    postContent: {
      type: String,
      required: true,
    },
    votes: {
      upvotes: {
        type: Number,
        default: 0,
      },
      downvotes: {
        type: Number,
        default: 0,
      },
    },
    comment:{
      type:Schema.Types.ObjectId,
      ref:"Comment"
    },
    tagsInPost: [
      {
        type: String, // e.g. "tech", "news", "sports"
        trim: true,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  }
);

export default mongoose.model("Post", postSchema);
