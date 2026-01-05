const Joi = require('joi');

const createComment = {
    body: Joi.object().keys({
        content: Joi.string().required(),
        postId: Joi.string().required(),
    }),
};

const getComments = {
    query: Joi.object().keys({
        post_id: Joi.string().required(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const getComment = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
};

const updateComment = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
    body: Joi.object().keys({
        content: Joi.string().required(),
    }),
};

const deleteComment = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
};

module.exports = {
    createComment,
    getComments,
    getComment,
    updateComment,
    deleteComment,
};
