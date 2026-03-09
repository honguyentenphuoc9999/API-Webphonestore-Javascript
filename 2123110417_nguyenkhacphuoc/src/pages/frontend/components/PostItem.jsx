// src/pages/frontend/components/PostItem.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { IMG_URL } from '../../../services/config';
import { FaCalendarAlt, FaUser } from 'react-icons/fa';

const PostItem = ({ post }) => {
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('vi-VN', options);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-indigo-600/10 transition-all duration-300 overflow-hidden group flex flex-col h-full relative">

            <Link to={`/tin-tuc/${post.slug || post.id}`} className="block relative overflow-hidden bg-slate-100 aspect-video">
                <img
                    src={post.thumbnail?.startsWith('http') ? post.thumbnail : `${IMG_URL}post/${post.thumbnail}`}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/e2e8f0/e2e8f0?text=News' }}
                />
                {/* Lớp phủ gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                {/* Badge Category (nếu có) */}
                <div className="absolute top-4 left-4 z-10 bg-indigo-600/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                    Tin công nghệ
                </div>
            </Link>

            <div className="p-5 flex flex-col flex-grow">
                {/* Meta data */}
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-3">
                    <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-indigo-500" />
                        {formatDate(post.created_at || new Date().toISOString())}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <FaUser className="text-indigo-500" />
                        Admin
                    </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-lg md:text-xl text-slate-800 leading-tight mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    <Link to={`/tin-tuc/${post.slug || post.id}`}>
                        {post.title}
                    </Link>
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4">
                    {post.description}
                </p>

                {/* Đọc tiếp button */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link to={`/tin-tuc/${post.slug || post.id}`} className="text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition-colors inline-flex items-center gap-1 group/link">
                        Đọc tiếp
                        <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>

        </div>
    );
};

export default PostItem;
