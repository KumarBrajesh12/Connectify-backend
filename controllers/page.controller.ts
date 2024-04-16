import {Page} from '../models/page.model';
import {Post} from '../models/post.model';

export const getAllPages = async (req, res) => {
  try {
    const pages = await Page.find();
    const pagesWithPosts = await Promise.all(pages.map(async (page) => {
      const postCount = await Post.countDocuments({ page: page._id });
      return {
        _id: page._id,
        name: page.name,
        postCount: postCount
      };
    }));
    res.json(pagesWithPosts);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAllPostsOfPage = async (req, res) => {
  const pageId = req.params.pageId;
  try {
    const posts = await Post.find({ page: pageId });
    res.json(posts);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const changeVisibiltyOfPost = async (req, res) => {
  try {
  } catch (error) {}
};
