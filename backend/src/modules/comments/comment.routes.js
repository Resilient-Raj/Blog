const express = require('express');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');
const commentValidation = require('./comment.validation');
const commentController = require('./comment.controller');

const router = express.Router();

router
    .route('/')
    .post(auth, validate(commentValidation.createComment), commentController.createComment)
    .get(validate(commentValidation.getComments), commentController.getComments);

router
    .route('/:id')
    .get(validate(commentValidation.getComment), commentController.getComment)
    .put(auth, validate(commentValidation.updateComment), commentController.updateComment)
    .delete(auth, validate(commentValidation.deleteComment), commentController.deleteComment);

module.exports = router;
