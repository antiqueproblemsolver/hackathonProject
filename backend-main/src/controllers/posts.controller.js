import Post from "../models/posts.model.js";

// CREATE
export const createPost = async (req, res) => {
  try {
    const { postTitle, postContent, tagsInPost } = req.body;
    const post = new Post({ postTitle, postContent, tagsInPost });
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ (All + By Id)
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { postTitle, postContent, tagsInPost } = req.body;
    const updated = await Post.findByIdAndUpdate(
      id,
      { postTitle, postContent, tagsInPost, updatedAt: Date.now() },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// VOTE (Upvote / Downvote)
export const votePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body; // "upvote" or "downvote"

    let update = {};
    if (type === "upvote") update = { $inc: { "votes.upvotes": 1 } };
    if (type === "downvote") update = { $inc: { "votes.downvotes": 1 } };

    const voted = await Post.findByIdAndUpdate(id, update, { new: true });
    res.status(200).json(voted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// FILTER BY TAGS
export const getPostsByTag = async (req, res) => {
  try {
    const { tag } = req.params;
    const posts = await Post.find({ tagsInPost: tag });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
