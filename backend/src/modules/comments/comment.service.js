const Comment = require('./comment.model');

const createComment = async (commentBody, authorId) => {
    const comment = new Comment({ ...commentBody, authorId });
    await comment.save();
    return comment;
};

const getCommentsByPostId = async (postId, options) => {
    const { limit = 10, page = 1 } = options;
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ postId })
        .limit(limit)
        .skip(skip)
        .populate('authorId', 'username email');

    const count = await Comment.countDocuments({ postId });

    return { count, rows: comments };
};

const getCommentById = async (id) => {
    return Comment.findById(id).populate('authorId', 'username email');
};

const updateCommentById = async (id, updateBody, authorId) => {
    const comment = await Comment.findById(id);
    if (!comment) {
        throw new Error('Comment not found');
    }
    if (comment.authorId.toString() !== authorId) {
        throw new Error('Forbidden: You are not the author of this comment');
    }
    Object.assign(comment, updateBody);
    await comment.save();
    return comment;
};

const deleteCommentById = async (id, authorId) => {
    const comment = await Comment.findById(id);
    if (!comment) {
        throw new Error('Comment not found');
    }
    if (comment.authorId.toString() !== authorId) {
        throw new Error('Forbidden: You are not the author of this comment');
    }
    await Comment.deleteOne({ _id: id });
    return comment;
};

module.exports = {
    createComment,
    getCommentsByPostId,
    getCommentById,
    updateCommentById,
    deleteCommentById,
};
