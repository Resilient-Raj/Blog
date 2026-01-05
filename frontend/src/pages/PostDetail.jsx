import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostDetail = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const postRes = await api.get(`/posts/${id}`);
                setPost(postRes.data);
                const commentsRes = await api.get(`/comments?post_id=${id}`);
                setComments(commentsRes.data.rows);
            } catch (err) {
                console.error('Failed to fetch data', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!user) return navigate('/login');
        try {
            const res = await api.post('/comments', { content: newComment, postId: id });
            setComments([...comments, { ...res.data, authorId: { username: 'You' } }]); // Optimistic update or refresh
            setNewComment('');
            // Ideally re-fetch or populate author correctly. For now simple append.
        } catch (err) {
            console.error('Failed to add comment', err);
        }
    };

    const handleDeletePost = async () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await api.delete(`/posts/${id}`);
                navigate('/');
            } catch (err) {
                alert('Failed to delete post');
            }
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (window.confirm('Delete this comment?')) {
            try {
                await api.delete(`/comments/${commentId}`);
                setComments(comments.filter(c => c._id !== commentId));
            } catch (err) {
                alert('Failed to delete comment');
            }
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (!post) return <div className="text-center py-10">Post not found</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
                <h1 className="text-4xl font-bold mb-4 text-gray-900">{post.title}</h1>
                <div className="flex justify-between items-center text-gray-500 mb-6 border-b pb-4">
                    <span>By {post.authorId?.username || 'Unknown'}</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-800 leading-relaxed text-lg mb-8">{post.content}</p>

                {/* Author Actions (Simplified check, assuming user object has _id matching authorId of post) 
            Note: In real app compare IDs strictly. Here user might only have token in context depending on implementation, 
            so we might hide buttons or they will fail API side if unauthorized. 
            However, we stored minimal user info. Let's assume we can fetch 'me' or just let backend reject.
        */}
                {(user) && (
                    <div className="flex gap-4">
                        {/* Only show if actually owner? Frontend doesn't know owner ID easily without decoding token or fetching profile. 
                     We'll show 'Delete' and let backend enforce. 
                 */}
                        <button onClick={handleDeletePost} className="text-red-500 hover:text-red-700">Delete Post</button>
                    </div>
                )}
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold mb-6">Comments ({comments.length})</h3>

                <div className="space-y-6 mb-8">
                    {comments.map((comment) => (
                        <div key={comment._id} className="border-b pb-4 last:border-0">
                            <p className="text-gray-800 mb-2">{comment.content}</p>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>By {comment.authorId?.username || 'Unknown'}</span>
                                {/* Delete comment button */}
                                <button onClick={() => handleDeleteComment(comment._id)} className="text-red-400 hover:text-red-600 text-xs">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>

                {user ? (
                    <form onSubmit={handleCommentSubmit} className="mt-6">
                        <textarea
                            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-blue-500"
                            placeholder="Add a comment..."
                            rows="3"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                        >
                            Post Comment
                        </button>
                    </form>
                ) : (
                    <p className="text-gray-600"><Link to="/login" className="text-blue-600 hover:underline">Login</Link> to comment.</p>
                )}
            </div>
        </div>
    );
};

export default PostDetail;
