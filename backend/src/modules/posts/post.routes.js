const express = require('express');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');
const postValidation = require('./post.validation');
const postController = require('./post.controller');

const router = express.Router();

router
    .route('/')
    .post(auth, validate(postValidation.createPost), postController.createPost)
    .get(validate(postValidation.getPosts), postController.getPosts);

router
    .route('/:id')
    .get(validate(postValidation.getPost), postController.getPost)
    .put(auth, validate(postValidation.updatePost), postController.updatePost)
    .delete(auth, validate(postValidation.deletePost), postController.deletePost);

module.exports = router;
