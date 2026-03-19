const express = require('express');
const router = express.Router();
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require('../models/post');

router.get('/', (req, res) => {
  res.redirect('/');
});

router.get('/new', (req, res) => {
  res.render('new');
});

router.get('/:id', (req, res) => {
  const post = getPostById(req.params.id);
  if (post) {
    res.render('post', { post });
  } else {
    res.status(404).render('404');
  }
});

router.get('/:id/edit', (req, res) => {
  const post = getPostById(req.params.id);
  if (post) {
    res.render('edit', { post });
  } else {
    res.status(404).render('404');
  }
});

router.post('/', (req, res) => {
  const { title, content, author } = req.body;
  if (title && content) {
    createPost(title, content, author || '匿名作者');
    res.redirect('/');
  } else {
    res.render('new', { error: '标题和内容不能为空' });
  }
});

router.post('/:id', (req, res) => {
  const { title, content } = req.body;
  if (title && content) {
    updatePost(req.params.id, title, content);
    res.redirect(`/posts/${req.params.id}`);
  } else {
    const post = getPostById(req.params.id);
    res.render('edit', { post, error: '标题和内容不能为空' });
  }
});

router.post('/:id/delete', (req, res) => {
  deletePost(req.params.id);
  res.redirect('/');
});

module.exports = router;
