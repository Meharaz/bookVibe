import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';

const BookDetails = () => {
  const book = useLoaderData(); 
  const { bookId } = useParams();

  console.log("Param ID:", bookId);
  console.log("Book Data:", book);

  return (
    <div>
      <h2>{book?.bookName}</h2>
      <img src={book?.image} alt={book?.bookName} />
    </div>
  );
};

export default BookDetails;
