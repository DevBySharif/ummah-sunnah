import BlogPost from '../models/BlogPost.js';

export async function listBlogPosts(req, res, next) {
  try {
    const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 });
    res.json({ data: posts });
  } catch (error) {
    next(error);
  }
}

export async function listBlogPostsAdmin(req, res, next) {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.json({ data: posts });
  } catch (error) {
    next(error);
  }
}

export async function getBlogPost(req, res, next) {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ message: 'Blog post not found.' });
    res.json({ data: post });
  } catch (error) {
    next(error);
  }
}

export async function createBlogPost(req, res, next) {
  try {
    const { title, slug, excerpt, content, coverImage, author, categories, published } = req.body;
    if (!title || !slug || !content) {
      return res.status(400).json({ message: 'Title, slug, and content are required.' });
    }

    const existing = await BlogPost.findOne({ slug });
    if (existing) {
      return res.status(409).json({ message: 'A blog post with this slug already exists.' });
    }

    const post = await BlogPost.create({ title, slug, excerpt, content, coverImage, author, categories, published });
    res.status(201).json({ data: post });
  } catch (error) {
    next(error);
  }
}

export async function updateBlogPost(req, res, next) {
  try {
    const updates = req.body;
    const post = await BlogPost.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: 'Blog post not found.' });
    res.json({ data: post });
  } catch (error) {
    next(error);
  }
}

export async function deleteBlogPost(req, res, next) {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Blog post not found.' });
    res.json({ data: post, message: 'Blog post deleted.' });
  } catch (error) {
    next(error);
  }
}
