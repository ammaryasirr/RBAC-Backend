const express = require('express')
const postController = require('../controllers/post.controller')
const {protect} = require('../middlewares/auth.middleware')
const authorizedRoles = require('../middlewares/rbac.middleware')
const upload = require('../middlewares/upload.middleware')

const route = express.Router();

route.post(
  '/',
  protect,
  authorizedRoles('author', 'admin'),
  upload.array('images', 10),
  postController.createPost
);

module.exports = route