import React from 'react';
import { FaStar, FaRegEye, FaBookmark, FaShareAlt } from 'react-icons/fa';

const NewsCard = ({ news }) => {
    const {
        title,
        author,
        rating,
        total_view,
        thumbnail_url,
        details,
        published_date,
    } = news;

    // Format the date nicely
    const date = new Date(author.published_date).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gray-50">
                <div className="flex items-center gap-3">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold text-sm text-gray-800">
                            {author.name}
                        </h3>
                        <p className="text-xs text-gray-500">{date}</p>
                    </div>
                </div>
                <div className="flex gap-2 text-gray-500">
                    <FaBookmark className="cursor-pointer hover:text-gray-700" />
                    <FaShareAlt className="cursor-pointer hover:text-gray-700" />
                </div>
            </div>

            {/* Thumbnail */}
            <img
                src={thumbnail_url}
                alt={title}
                className="w-full h-60 object-cover"
            />

            {/* Body */}
            <div className="p-4 space-y-3">
                <h2 className="text-lg font-bold leading-snug text-gray-800">
                    {title}
                </h2>

                <p className="text-gray-600 text-sm">
                    {details.length > 150 ? (
                        <>
                            {details.slice(0, 150)}...
                            <span className="text-blue-500 hover:underline cursor-pointer">
                                Read More
                            </span>
                        </>
                    ) : (
                        details
                    )}
                </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-3 border-t text-sm text-gray-600">
                <div className="flex items-center gap-1 text-orange-500">
                    {[...Array(rating.number)].map((elem, index) => (
                        <FaStar key={index} />
                    ))}
                    <span className="text-gray-800 font-semibold">{rating.number}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500">
                    <FaRegEye />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
