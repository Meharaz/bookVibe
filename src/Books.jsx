import React, { useEffect, useState } from 'react';
import BooksCard from './BooksCard';

const Books = () => {
    const [books, setBooks] = useState([]);
    useEffect(() => {
        fetch("/booksData.json")
            .then(res => res.json())
            .then(data => setBooks(data))
    }, [])
    return (
        <div>
            <h1 className='text-4xl font-extrabold font-playfair text-center my-20 '>Books</h1>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2 my-4'>
                {
                    books.map(book =>
                        <BooksCard
                            key={book.bookId}
                            book={book}
                        >

                        </BooksCard>
                    )
                }
            </div>
        </div>
    );
};

export default Books;