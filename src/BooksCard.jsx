import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const BooksCard = ({ book }) => {
    return (
        // <Link 
        // to={`/books/${book.bookId}`}
        // key={book.bookId}
        // >

        <Link 
        to={`/book/${book.bookId}`}
        >
            <div className="card bg-base-100 shadow-md border rounded-xl p-4">
                {/* Book Image */}
                <figure className="h-48 flex items-center justify-center">
                    <img
                        src={book.image}
                        alt={book.title}
                        className="max-h-40 object-contain"
                    />
                </figure>

                {/* Tags */}
                <div className="flex gap-2 mt-3 flex-wrap">
                    {book.tags?.map((tag, i) => (
                        <div
                            key={i}
                            className="badge badge-success badge-outline text-sm px-3 py-1 text-"
                        >
                            {tag}
                        </div>
                    ))}
                </div>

                {/* Title */}
                <h2 className="text-lg font-bold mt-2">{book.title}</h2>

                {/* Author */}
                <p className="text-sm text-gray-500">By : {book.author}</p>

                {/* Footer */}
                <div className="flex justify-between items-center border-t pt-3 mt-3">
                    <p className="text-sm text-gray-600">{book.category}</p>
                    <div className="flex items-center gap-1">
                        <span className="font-semibold">{book.rating}</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            className="w-4 h-4 text-yellow-500"
                        >
                            <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.787 1.402 8.172L12 18.896l-7.336 3.874 1.402-8.172L.132 9.211l8.2-1.193z" />
                        </svg>
                    </div>
                </div>
            </div>

        </Link>
        // </Link>
    );
};

export default BooksCard;