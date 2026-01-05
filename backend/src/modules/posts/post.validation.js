const Joi = require('joi');

const createPost = {
    body: Joi.object().keys({
        title: Joi.string().required().min(3),
        content: Joi.string().required(),
    }),
};

const getPosts = {
    query: Joi.object().keys({
        title: Joi.string(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const getPost = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
};

const updatePost = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
    body: Joi.object().keys({
        title: Joi.string().min(3),
        content: Joi.string(),
    }).min(1),
};

const deletePost = {
    params: Joi.object().keys({
        id: Joi.string().required(),
    }),
};

module.exports = {
    createPost,
    getPosts,
    getPost,
    updatePost,
    deletePost,
};
