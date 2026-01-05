const commentService = require('./comment.service');

const createComment = async (req, res) => {
    try {
        const comment = await commentService.createComment(req.body, req.user.id);
        res.status(201).send(comment);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const getComments = async (req, res) => {
    try {
        if (!req.query.post_id) {
            return res.status(400).send({ error: 'post_id is required' });
        }
        const options = {
            limit: req.query.limit,
            page: req.query.page,
        };
        const result = await commentService.getCommentsByPostId(req.query.post_id, options);
        res.send(result);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const getComment = async (req, res) => {
    try {
        const comment = await commentService.getCommentById(req.params.id);
        if (!comment) {
            return res.status(404).send({ error: 'Comment not found' });
        }
        res.send(comment);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const updateComment = async (req, res) => {
    try {
        const comment = await commentService.updateCommentById(req.params.id, req.body, req.user.id);
        res.send(comment);
    } catch (error) {
        if (error.message.includes('Forbidden') || error.message.includes('not found')) {
            res.status(error.message.includes('not found') ? 404 : 403).send({ error: error.message });
        } else {
            res.status(400).send({ error: error.message });
        }
    }
};

const deleteComment = async (req, res) => {
    try {
        await commentService.deleteCommentById(req.params.id, req.user.id);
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
    createComment,
    getComments,
    getComment,
    updateComment,
    deleteComment,
};
