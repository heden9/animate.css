const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/posts.json');

let posts = [];

function loadPosts() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      posts = JSON.parse(data);
    } else {
      posts = [
        {
          id: 1,
          title: '欢迎来到我的博客',
          content: '这是我的第一篇博客文章！我很高兴能分享我的想法和经验。',
          author: '博主',
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Node.js 入门指南',
          content: 'Node.js 是一个基于 Chrome V8 引擎的 JavaScript 运行时环境。它允许你在服务器端运行 JavaScript 代码。',
          author: '博主',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ];
      savePosts();
    }
  } catch (error) {
    console.error('Error loading posts:', error);
    posts = [];
  }
}

function savePosts() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.error('Error saving posts:', error);
  }
}

function getAllPosts() {
  return posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getPostById(id) {
  return posts.find(post => post.id === parseInt(id));
}

function createPost(title, content, author) {
  const newPost = {
    id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
    title,
    content,
    author,
    createdAt: new Date().toISOString()
  };
  posts.push(newPost);
  savePosts();
  return newPost;
}

function updatePost(id, title, content) {
  const post = getPostById(id);
  if (post) {
    post.title = title;
    post.content = content;
    post.updatedAt = new Date().toISOString();
    savePosts();
    return post;
  }
  return null;
}

function deletePost(id) {
  const index = posts.findIndex(post => post.id === parseInt(id));
  if (index !== -1) {
    posts.splice(index, 1);
    savePosts();
    return true;
  }
  return false;
}

loadPosts();

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
