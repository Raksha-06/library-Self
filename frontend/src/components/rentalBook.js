import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/userdb.css";
import Layout from "./layout";
import { handleLike, handleCart } from "./clickEvents";

const BookListRentals = ({ books, sectionClassName }) => {
  const [likedBooks, setLikedBooks] = useState([]);
  const [cartBooks, setCartBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  // const isRentalSection=isRentalSection;
  const navigate = useNavigate();
  useEffect(() => {
    const fetchSessionData = () => {
      const storedLikedBooks = sessionStorage.getItem("likes");
      const storedCartBooks = sessionStorage.getItem("cart");

      // Set the state with session data
      setLikedBooks(storedLikedBooks ? JSON.parse(storedLikedBooks) : []);
      setCartBooks(storedCartBooks ? JSON.parse(storedCartBooks) : []);

      // Set loading to false after sessionStorage has been read
      setLoading(false);
    };

    fetchSessionData();
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }

  const handleNavigation = (isbn) => {
    navigate(`/book/bookpdf`, { state: {isbn:isbn} });
  };
console.log("hello",books[0].book);
  return (
    <Layout>
      <section className={sectionClassName}>
  {books.map((book) => {
    const bookData = book.book || book; // rental.book OR plain book object

    return (
      <div
        className="cards-usd"
        key={bookData.isbn}
        onClick={() => handleNavigation(bookData.isbn)}
      >
        <div className="description">
          <img
            src={bookData.imageUrl}
            alt={bookData.title}
            className="book-card-img"
          />
          <div className="description-content">
            <p className="book-title">{bookData.title}</p>
            <p className="author">
              <span className="highlight-content">by </span>
              {bookData.author}
            </p>
            <p className="genre">
              <span className="highlight-content">Genre </span>
              {bookData.genre}
            </p>
            <p className="ratings">
              Ratings{" "}
              <span className="highlight-content">{bookData.rating} ⭐</span>
            </p>
            <p className="rent-status">
              Rental Status :
              <span className="highlight-content">{bookData.rentalStatus}</span>
            </p>
            {bookData.rentalStatus === "yes" && (
              <p className="rental-amount">
                Rental Amount:
                <span className="highlight-content">
                  {" "}
                  &#8377;{bookData.rentalAmountPerDay}
                </span>
              </p>
            )}
            {book.rentalDate && (
              <p className="rental-date">
                Rented On:
                <span className="highlight-content">
                  {new Date(book.rentalDate).toLocaleDateString()}
                </span>
              </p>
            )}
            {book.expiryDate && (
              <p className="expiry-date">
                Expires On:
                <span className="highlight-content">
                  {new Date(book.expiryDate).toLocaleDateString()}
                </span>
              </p>
            )}
          </div>
        </div>
        {/* <div className="description-footer">
          <p>
            MPR{" "}
            <span className="highlight-content">
              &#8377;{bookData.purchaseCost}
            </span>
          </p>
          <div className="description-footer-icon">
            <i
              className={`fas fa-shopping-cart ft-icon ${
                cartBooks.includes(bookData._id) ? "active-cart" : ""
              }`}
              onClick={(event) => handleCart(event, bookData._id)}
            ></i>
            <i
              className={`fas fa-heart ft-icon ${
                likedBooks.includes(bookData._id) ? "active-like" : ""
              }`}
              onClick={(event) => handleLike(event, bookData._id)}
            ></i>
          </div>
        </div> */}
      </div>
    );
  })}
</section>

    </Layout>
  );
};
export default BookListRentals;