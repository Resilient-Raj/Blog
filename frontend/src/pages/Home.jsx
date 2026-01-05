import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts');
                // Handle different response structures gracefully
                const postList = response.data.rows || response.data || [];
                setPosts(postList);
            } catch (err) {
                console.error('Failed to fetch posts', err);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-3 tracking-tight">
                        Latest Stories
                    </h1>
                    <p className="text-slate-400 text-lg">Discover thoughts and insights from our community</p>
                </div>
                {!loading && posts.length > 0 && (
                    <div className="text-slate-500 font-medium">Showing {posts.length} posts</div>
                )}
            </div>

            {loading ? (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 h-72 animate-pulse border border-slate-700/50">
                            <div className="h-6 bg-slate-700 rounded w-3/4 mb-4"></div>
                            <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
                            <div className="h-4 bg-slate-700 rounded w-5/6 mb-6"></div>
                            <div className="mt-auto flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-700"></div>
                                <div className="h-4 bg-slate-700 rounded w-1/3"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center py-20 bg-slate-800/30 rounded-3xl border border-dashed border-slate-700">
                    <div className="text-6xl mb-4">📝</div>
                    <h3 className="text-2xl font-bold text-slate-200 mb-2">No posts yet</h3>
                    <p className="text-slate-400 mb-8 max-w-md mx-auto">Be the first to share your thoughts with the world. Create a post and start the conversation.</p>
                    <Link to="/create-post" className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-1">
                        Start Writing
                    </Link>
                </div>
            ) : (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <div key={post._id} className="card group flex flex-col h-full bg-slate-800/40 hover:bg-slate-800/60 border-slate-700/50 hover:border-indigo-500/30">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                    {(post.authorId?.username?.[0] || 'U').toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">
                                        {post.authorId?.username || 'Unknown Author'}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {new Date(post.createdAt).toLocaleDateString(undefined, {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>

                            <Link to={`/posts/${post._id}`} className="block flex-grow mb-4">
                                <h2 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all line-clamp-2">
                                    {post.title}
                                </h2>
                                <p className="text-slate-400 leading-relaxed line-clamp-3 text-sm">
                                    {post.content}
                                </p>
                            </Link>

                            <div className="mt-auto pt-4 border-t border-slate-700/50 flex justify-between items-center text-sm">
                                <Link to={`/posts/${post._id}`} className="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1 transition-colors">
                                    Read more
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </Link>
                                <div className="flex items-center gap-2 text-slate-500">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path></svg>
                                    <span>Comment</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
