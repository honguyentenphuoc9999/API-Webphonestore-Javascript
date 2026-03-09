// src/pages/frontend/home/PostNew.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostServices from '../../../services/PostServices';
import PostItem from '../components/PostItem';

const PostNew = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            setLoading(true);
            try {
                const result = await PostServices.getNew(4);
                if (result) {
                    setPosts(result);
                }
            } catch (error) {
                console.error("Lỗi khi tải bài viết mới:", error);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto px-4 my-10">
                <h2 className="text-3xl font-bold text-center mb-8">BÀI VIẾT MỚI NHẤT</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[...Array(4)].map((_, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                            <div className="bg-gray-300 h-48 rounded-md mb-4"></div>
                            <div className="bg-gray-300 h-6 rounded w-3/4 mb-2"></div>
                            <div className="bg-gray-300 h-4 rounded w-full mb-1"></div>
                            <div className="bg-gray-300 h-4 rounded w-5/6"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    if (posts.length === 0) {
        return null;
    }

    return (
        <div className="bg-gray-50 py-12">
            <div className='container mx-auto px-4'>
                <h2 className='text-3xl font-bold text-center mb-8 text-gray-800'>BÀI VIẾT MỚI NHẤT</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {posts.map((post) => (
                        <PostItem key={post.id} post={post} />
                    ))}
                </div>
                <div className="text-center mt-10">
                    {/* SỬA LỖI: Đổi đường dẫn từ /bai-viet sang /tin-tuc */}
                    <Link to="/tin-tuc" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Xem tất cả bài viết
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PostNew;
