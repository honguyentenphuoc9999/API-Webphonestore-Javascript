// src/pages/frontend/post/detail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PostServices from '../../../services/PostServices';
import { IMG_URL } from '../../../services/config';
import PostItem from '../components/PostItem';
import { FaCalendarAlt, FaUser, FaChevronRight, FaFacebook, FaTwitter, FaLink } from 'react-icons/fa';

const PostDetailPage = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await PostServices.getBySlug(slug);
                if (result && result.post) {
                    setPost(result.post);
                    setRelatedPosts(result.related_posts || []);
                } else {
                    setError(result?.message || 'Không tìm thấy bài viết.');
                }
                setLoading(false);
            } catch (err) {
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
                console.error(err);
                setLoading(false);
            }
        };

        fetchData();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [slug]);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('vi-VN', options);
    };

    if (loading) {
        return (
            <div className="bg-slate-50 min-h-screen flex justify-center py-20">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-slate-500 font-medium">Đang tải bài viết...</p>
                </div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full mx-4 border border-slate-100">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">!</div>
                    <p className="text-2xl text-slate-800 font-bold mb-4">Lỗi tải dữ liệu</p>
                    <p className="text-slate-500 mb-8">{error || 'Không tìm thấy bài viết này.'}</p>
                    <Link to="/tin-tuc" className="inline-block w-full bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                        Quay lại trang Tin tức
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pb-16">

            {/* Breadcrumb Layer */}
            <div className="bg-white border-b border-slate-200 py-3 mb-8">
                <div className="container mx-auto px-4 lg:px-8 flex items-center flex-wrap gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <Link to="/tin-tuc" className="hover:text-indigo-600 transition-colors">Tin tức</Link>
                    {post.topic_name && (
                        <>
                            <FaChevronRight className="text-[10px]" />
                            <Link to={`/chu-de/${post.topic_slug}`} className="hover:text-indigo-600 transition-colors">{post.topic_name}</Link>
                        </>
                    )}
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Main Content Area (Reading Zone) */}
                    <div className="lg:col-span-8">
                        <article className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 mb-8">

                            {/* Article Header */}
                            <header className="mb-8 border-b border-slate-100 pb-8">
                                <div className="mb-4 flex flex-wrap items-center gap-3">
                                    <Link
                                        to={`/chu-de/${post.topic_slug}`}
                                        className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide hover:bg-indigo-100 transition-colors"
                                    >
                                        {post.topic_name}
                                    </Link>
                                </div>

                                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 my-4 leading-tight">
                                    {post.title}
                                </h1>

                                <div className="flex flex-wrap items-center justify-between mt-6 pt-4 border-t border-slate-50">
                                    <div className="flex items-center text-sm text-slate-500 gap-4 md:gap-6 font-medium">
                                        <span className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                                                <FaUser />
                                            </div>
                                            Administrator
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-slate-400" />
                                            {formatDate(post.created_at)}
                                        </span>
                                    </div>

                                    {/* Social Share (Static UI) */}
                                    <div className="flex items-center gap-2 mt-4 sm:mt-0">
                                        <span className="text-sm text-slate-500 mr-2">Chia sẻ:</span>
                                        <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-colors">
                                            <FaFacebook />
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-sky-500 hover:text-white transition-colors">
                                            <FaTwitter />
                                        </button>
                                        <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-800 hover:text-white transition-colors">
                                            <FaLink />
                                        </button>
                                    </div>
                                </div>
                            </header>

                            {/* Cover Image */}
                            <figure className="mb-10">
                                <img
                                    src={post.thumbnail?.startsWith('http') ? post.thumbnail : `${IMG_URL}post/${post.thumbnail}`}
                                    alt={post.title}
                                    className="w-full h-auto object-cover rounded-2xl shadow-sm"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x450/f8fafc/cbd5e1?text=Image' }}
                                />
                            </figure>

                            {/* Article Body Content */}
                            <div
                                className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-800 prose-a:text-indigo-600 hover:prose-a:text-indigo-700 prose-img:rounded-2xl prose-img:shadow-md"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />

                        </article>
                    </div>

                    {/* Sidebar Zone */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24">

                            {/* Đăng ký nhận bản tin (Block Decorator) */}
                            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-md p-6 mb-8 text-white">
                                <h3 className="text-xl font-bold mb-2">Đăng ký nhận bản tin</h3>
                                <p className="text-indigo-100 text-sm mb-4">Nhận thông báo về tin tức công nghệ mới nhất mỗi ngày.</p>
                                <form className="flex" onSubmit={e => e.preventDefault()}>
                                    <input type="email" placeholder="Email của bạn" className="w-full px-4 py-2 rounded-l-xl text-slate-800 outline-none text-sm placeholder-slate-400" />
                                    <button className="bg-slate-900 text-white px-4 py-2 rounded-r-xl text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap">
                                        Gửi
                                    </button>
                                </form>
                            </div>

                            {/* Related Posts */}
                            {relatedPosts.length > 0 && (
                                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                                    <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                                        Bài viết liên quan
                                        <div className="flex-1 h-px bg-slate-100"></div>
                                    </h3>
                                    <div className="flex flex-col gap-6">
                                        {relatedPosts.map(relatedPost => (
                                            <div key={relatedPost.id} className="group cursor-pointer">
                                                <Link to={`/tin-tuc/${relatedPost.slug || relatedPost.id}`} className="flex gap-4 items-center">
                                                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-100">
                                                        <img
                                                            src={relatedPost.thumbnail?.startsWith('http') ? relatedPost.thumbnail : `${IMG_URL}post/${relatedPost.thumbnail}`}
                                                            alt={relatedPost.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200/f8fafc/cbd5e1?text=T' }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-800 line-clamp-2 text-sm md:text-base group-hover:text-indigo-600 transition-colors leading-tight mb-2">
                                                            {relatedPost.title}
                                                        </h4>
                                                        <span className="text-xs text-slate-500 flex items-center gap-1.5">
                                                            <FaCalendarAlt className="text-slate-300" />
                                                            {formatDate(relatedPost.created_at)}
                                                        </span>
                                                    </div>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Tags (Placeholder UI) */}
                            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mt-8">
                                <h3 className="text-lg font-bold text-slate-800 mb-4">Từ khóa phổ biến</h3>
                                <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                                    {['Apple', 'iPhone 15', 'Samsung S24', 'Laptop đồ họa', 'Mẹo vặt', 'iOS 18'].map(tag => (
                                        <span key={tag} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 cursor-pointer transition-colors">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostDetailPage;
