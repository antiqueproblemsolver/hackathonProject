import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  votePost,
  getPostsByTag,
} from "../controllers/posts.controller.js";

const router = express.Router();

router.post("/", createPost);           // Create post
router.get("/", getPosts);              // Get all posts
router.get("/:id", getPostById);        // Get single post
router.put("/:id", updatePost);         // Update post
router.delete("/:id", deletePost);      // Delete post
router.post("/vote/:id", votePost);     // Upvote / Downvote
router.get("/tag/:tag", getPostsByTag); // Get posts by tag

export default router;
