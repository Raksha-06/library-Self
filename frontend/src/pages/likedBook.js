import React, { useEffect, useState } from "react";
import api from "../services/api";
import BookList from "../components/bookList";

const Likes = () => {
  const [books, setBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch books from backend
    const fetchBooks = async () => {
      try {
        const response = await api.get("/books");
        if (response.data && response.data.data.books) {
          setBooks(response.data.data.books); // Set all books in state
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
        setError(error); // Set error state
        setBooks([]); // Set empty array if error occurs
      } finally {
        setLoading(false); // End loading
      }
    };

    fetchBooks();
  }, []);

  useEffect(() => {
    if (books.length > 0) {
      const likedBookIds = sessionStorage.getItem("likes")
        ? JSON.parse(sessionStorage.getItem("likes"))
        : [];

      const filteredBooks = books.filter((book) =>
        likedBookIds.includes(book._id)
      );
      setLikedBooks(filteredBooks);
    }
  }, [books]);
  if (loading) return <div>Loading...</div>;
  if (error)
    return <div>Error: {error.message || "Unknown error occurred"}</div>;

  return (
    <BookList
      books={likedBooks}
      sectionClassName="container-dir-col-view-all"
    />
  );
};

export default Likes;
