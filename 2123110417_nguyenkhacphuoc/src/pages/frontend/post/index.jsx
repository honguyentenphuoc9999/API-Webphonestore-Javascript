// src/pages/frontend/post/index.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostServices from '../../../services/PostServices';
import PostItem from '../components/PostItem';
import { FaNewspaper, FaChevronRight } from 'react-icons/fa';

const PostPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [limit] = useState(9); // 9 bài viết
    const [total, setTotal] = useState(15);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const result = await PostServices.list(page, limit);
                if (result && result.posts) {
                    setPosts(result.posts);
                    setTotal(result.pagination?.total || 0);
                } else {
                    setPosts([]);
                }
                setLoading(false);
            } catch (err) {
                setError("Không thể tải dữ liệu bài viết.");
                console.error(err);
                setLoading(false);
            }
        };
        fetchPosts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [page, limit]);

    const totalPages = Math.ceil(total / limit);

    const renderPagination = () => {
        if (totalPages <= 1) return null;

        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`w-10 h-10 mx-1 flex items-center justify-center rounded-xl font-medium transition-all ${page === i
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200'
                        }`}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-16">

            {/* Breadcrumb */}
            <div className="bg-white border-b border-slate-200 py-3 mb-8">
                <div className="container mx-auto px-4 lg:px-8 flex items-center gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <span className="text-slate-800 font-medium">Tin tức công nghệ</span>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">

                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-4 text-2xl shadow-inner">
                        <FaNewspaper />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                        Tin tức & Góc nhìn công nghệ
                    </h1>
                    <p className="text-slate-500 text-lg">Cập nhật nhanh chóng, đánh giá chuyên sâu và giải mã các xu hướng mới nhất trong thế giới số.</p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {[...Array(6)].map((_, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-sm p-5 animate-pulse border border-slate-100">
                                <div className="bg-slate-200 h-48 rounded-xl mb-6"></div>
                                <div className="bg-slate-200 h-6 w-1/4 rounded mb-4"></div>
                                <div className="bg-slate-200 h-5 w-full rounded mb-2"></div>
                                <div className="bg-slate-200 h-5 w-5/6 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md mx-auto border border-red-100">
                        <p className="text-red-500 font-medium">{error}</p>
                    </div>
                ) : posts.length > 0 ? (
                    <>
                        {/* Lưới Tin Tức */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                            {posts.map((post) => (
                                <PostItem key={post.id} post={post} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center items-center mt-12 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-fit mx-auto">
                            <button
                                onClick={() => setPage(p => Math.max(p - 1, 1))}
                                disabled={page === 1}
                                className="w-10 h-10 mx-1 flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:hover:bg-slate-50 disabled:hover:text-slate-600 disabled:cursor-not-allowed"
                            >
                                <FaChevronRight className="rotate-180 text-xs" />
                            </button>
                            {renderPagination()}
                            <button
                                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                                disabled={page === totalPages}
                                className="w-10 h-10 mx-1 flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:hover:bg-slate-50 disabled:hover:text-slate-600 disabled:cursor-not-allowed"
                            >
                                <FaChevronRight className="text-xs" />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <FaNewspaper className="text-6xl text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-700 mb-2">Chưa có bài viết nào</h3>
                        <p className="text-slate-500">Chúng tôi đang cập nhật nội dung. Vui lòng quay lại sau.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PostPage;
