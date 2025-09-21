import express from "express";
import {
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
  voteComment,
} from "../controllers/comment.controller.js";

const router = express.Router();

router.post("/", createComment);                  // Create comment
router.get("/:postId", getCommentsByPost);        // Get comments for a post
router.put("/:id", updateComment);                // Update comment
router.delete("/:id", deleteComment);             // Delete comment
router.post("/vote/:id", voteComment);            // Upvote / Downvote

export default router;
