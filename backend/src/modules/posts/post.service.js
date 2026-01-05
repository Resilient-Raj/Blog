const Post = require('./post.model');

const createPost = async (postBody, authorId) => {
    const post = new Post({ ...postBody, authorId });
    await post.save();
    return post;
};

const queryPosts = async (filter, options) => {
    const { limit = 10, page = 1 } = options;
    const skip = (page - 1) * limit;

    // Build filter object (e.g. partial match for title)
    const query = {};
    if (filter.title) {
        query.title = { $regex: filter.title, $options: 'i' };
    }

    const posts = await Post.find(query)
        .limit(limit)
        .skip(skip)
        .populate('authorId', 'username email');

    const count = await Post.countDocuments(query);

    return { count, rows: posts };
};

const getPostById = async (id) => {
    return Post.findById(id).populate('authorId', 'username email');
};

const updatePostById = async (id, updateBody, authorId) => {
    const post = await Post.findById(id);
    if (!post) {
        throw new Error('Post not found');
    }
    if (post.authorId.toString() !== authorId) {
        throw new Error('Forbidden: You are not the author of this post');
    }
    Object.assign(post, updateBody);
    await post.save();
    return post;
};

const deletePostById = async (id, authorId) => {
    const post = await Post.findById(id);
    if (!post) {
        throw new Error('Post not found');
    }
    if (post.authorId.toString() !== authorId) {
        throw new Error('Forbidden: You are not the author of this post');
    }
    await Post.deleteOne({ _id: id });
    return post;
};

module.exports = {
    createPost,
    queryPosts,
    getPostById,
    updatePostById,
    deletePostById,
};
