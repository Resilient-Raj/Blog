import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { useAuth } from './context/AuthContext';

// Placeholders for now, will create next
const Home = () => <div className="p-4">Home Page</div>;
const Login = () => <div className="p-4">Login Page</div>;
const Register = () => <div className="p-4">Register Page</div>;
const CreatePost = () => <div className="p-4">Create Post Page</div>;
const PostDetail = () => <div className="p-4">Post Detail Page</div>;

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;
    return children;
};

// Import actual pages (we will create them in next steps, but defining routes now)
import HomePage from './pages/Home';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import CreatePostPage from './pages/CreatePost';
import PostDetailPage from './pages/PostDetail';


function App() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route
                        path="/create-post"
                        element={
                            <ProtectedRoute>
                                <CreatePostPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/posts/:id" element={<PostDetailPage />} />
                </Routes>
            </div>
        </div>
    );
}

export default App;
