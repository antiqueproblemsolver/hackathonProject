import Comment from "../models/comments.model.js";

// CREATE
export const createComment = async (req, res) => {
  try {
    const { postId, author, text } = req.body;
    const comment = new Comment({ postId, author, text });
    await comment.save();
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ (All comments of a post)
export const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await Comment.find({ postId });
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const updated = await Comment.findByIdAndUpdate(
      id,
      { text },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    await Comment.findByIdAndDelete(id);
    res.status(200).json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// VOTE (Upvote / Downvote)
export const voteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body; // "upvote" or "downvote"

    let update = {};
    if (type === "upvote") update = { $inc: { "votes.upvotes": 1 } };
    if (type === "downvote") update = { $inc: { "votes.downvotes": 1 } };

    const voted = await Comment.findByIdAndUpdate(id, update, { new: true });
    res.status(200).json(voted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
