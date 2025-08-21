import { createBrowserRouter, Link } from "react-router-dom";
import ErrorPage from "./ErrorPage";
import MainLayout from "./MainLayout";
import Home from "./Home";
import BookDetails from "./BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "",
        element: <Home />
        // element: <Link adsfasdfto={`/books`}></Link>  
          },
      {
        path: "/book/:bookId",
        element: <BookDetails />,
        loader: ({ params }) =>
          fetch('/booksData.json')
            .then(res => res.json())
            .then(data => data.find(book => book.bookId === parseInt(params.bookId)))

      }
    ]
  },
  // {
  //   path: "*",
  //   element: <ErrorPage/>
  // }
]);


