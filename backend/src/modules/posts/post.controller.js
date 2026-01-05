const postService = require('./post.service');

const createPost = async (req, res) => {
    try {
        const post = await postService.createPost(req.body, req.user.id);
        res.status(201).send(post);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const getPosts = async (req, res) => {
    try {
        const filter = {};
        if (req.query.title) {
            filter.title = req.query.title;
        }
        const options = {
            limit: req.query.limit,
            page: req.query.page,
        };
        const result = await postService.queryPosts(filter, options);
        res.send(result);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const getPost = async (req, res) => {
    try {
        const post = await postService.getPostById(req.params.id);
        if (!post) {
            return res.status(404).send({ error: 'Post not found' });
        }
        res.send(post);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const updatePost = async (req, res) => {
    try {
        const post = await postService.updatePostById(req.params.id, req.body, req.user.id);
        res.send(post);
    } catch (error) {
        if (error.message.includes('Forbidden') || error.message.includes('not found')) {
            res.status(error.message.includes('not found') ? 404 : 403).send({ error: error.message });
        } else {
            res.status(400).send({ error: error.message });
        }
    }
};

const deletePost = async (req, res) => {
    try {
        await postService.deletePostById(req.params.id, req.user.id);
        res.status(204).send();
    } catch (error) {
        if (error.message.includes('Forbidden') || error.message.includes('not found')) {
            res.status(error.message.includes('not found') ? 404 : 403).send({ error: error.message });
        } else {
            res.status(400).send({ error: error.message });
        }
    }
};

module.exports = {
    createPost,
    getPosts,
    getPost,
    updatePost,
    deletePost,
};
