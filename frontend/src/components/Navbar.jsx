import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur-md supports-[backdrop-filter]:bg-slate-900/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
                            B
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                            BlogApp
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
                            Home
                        </Link>
                        {user ? (
                            <>
                                <Link to="/create-post" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
                                    Write
                                </Link>
                                <div className="h-4 w-px bg-slate-700"></div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-slate-400">
                                        Hi, <span className="text-indigo-400 font-semibold">{user.username}</span>
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
                                    Sign In
                                </Link>
                                <Link to="/register" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
