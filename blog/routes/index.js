const express = require('express');
const router = express.Router();
const { getAllPosts } = require('../models/post');

router.get('/', (req, res) => {
  const posts = getAllPosts();
  res.render('index', { posts });
});

module.exports = router;
