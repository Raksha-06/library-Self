import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { handleLike, handleCart } from "./clickEvents";
import Layout from "../components/layout";
import "../assets/styles/bookDes.css";
import { useNavigate } from 'react-router-dom';
const BookDescription = () => {
  const location = useLocation();
  const {book,fromRental} = location.state||{};
  const navigate = useNavigate();
  const [isInCart, setIsInCart] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [rating, setRating] = useState(null);
  const [isRatingVisible, setIsRatingVisible] = useState(false);
  const [tempRating, setTempRating] = useState(0); // Temporary state for the rating input

  useEffect(() => {
    const cartBooks = JSON.parse(sessionStorage.getItem("cart") || "[]");
    setIsInCart(cartBooks.includes(book._id));
    const likedBooks = JSON.parse(sessionStorage.getItem("likes") || "[]");
    setIsLiked(likedBooks.includes(book._id));

    const fetchRating = async () => {
      try {
        const requestBody = {
          bookId: book._id,
        };
        const response = await axios.post(
          "http://localhost:5000/api/libraryself/user/getRating",
          requestBody,
          { withCredentials: true }
        );

        if (response.status === 200) {
          const fetchedRating = response.data.existRating;
          setRating(fetchedRating);
          setTempRating(fetchedRating || 0); // Initialize tempRating with existing rating
        } else {
          setRating(null); // No rating found
          setTempRating(0); // Set to zero if no rating found
        }
      } catch (err) {
        console.log("Error fetching rating. Try again later.");
      }
    };

    fetchRating();
  }, [book]);

  if (!book) {
    return <div>Book not found or state was not passed correctly</div>;
  }

  const handleCartToggle = async (event, bookId) => {
    await handleCart(event, bookId);
    const updatedCartBooks = JSON.parse(sessionStorage.getItem("cart") || "[]");
    setIsInCart(updatedCartBooks.includes(bookId));
  };

  const handleLikeToggle = async (event, bookId) => {
    await handleLike(event, bookId);
    const updatedLikedBooks = JSON.parse(
      sessionStorage.getItem("likes") || "[]"
    );
    setIsLiked(updatedLikedBooks.includes(bookId));
  };

  const handleStarClick = (rate) => {
    setTempRating(rate); // Temporarily set the rating when a star is clicked
  };

  const handleSubmitRating = async () => {
    try {
      // If no rating is selected (i.e., tempRating is 0), set the rating to 0
      const finalRating = tempRating === 0 ? 0 : tempRating;
      const responseBody = {
        bookId: book._id,
        ratings: finalRating,
      };
      const response = await axios.post(
        "http://localhost:5000/api/libraryself/user/addRating",
        responseBody,
        { withCredentials: true }
      );
      console.log(response);
      setRating(finalRating); // Update the permanent rating
      setIsRatingVisible(false); // Hide the star selection after submission
    } catch (err) {
      console.log("Not able to add review. Try again later.");
    }
  };

  const renderStars = (currentRating) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          style={{
            cursor: "pointer",
            fontSize: "25px",
            color: i <= currentRating ? "gold" : "white",
          }}
          onClick={() => handleStarClick(i)}
        >
          ★
        </span>
      );
    }
    return stars;
  };


    const handleReadClick = () => {
    navigate('/user/book/bookpdf', {
      state: {
        isbn:book.isbn,
      },
    });
  };

  return (
    <Layout>
      <section className="bookDescription">
        <p className="book-title">{book.title}</p>
        <img src={book.imageUrl} alt={book.title} className="book-card-img" />
       {fromRental && <button className="read-btn" onClick={handleReadClick}>Read</button>}

        <div className="book-actions">
          <button
            className={`book-des ${isInCart ? "active-cart" : ""}`}
            onClick={(event) => handleCartToggle(event, book._id)}
          >
            {isInCart ? "In Cart" : "Add to Cart"}
          </button>
          <button
            className={`book-des ${isLiked ? "active-like" : ""}`}
            onClick={(event) => handleLikeToggle(event, book._id)}
          >
            {isLiked ? "Liked" : "Like"}
          </button>
        </div>
        <div className="book-description-content">
          <p className="author">
            <span className="highlight-content"> By </span>
            {book.author}
          </p>
          <p className="genre">
            <span className="highlight-content">Genre </span>
            {book.genre}
          </p>
          <p className="summary">
            <span className="highlight-content">Description </span>
            {book.description}
          </p>
          <p className="ratings">
            Ratings: <span className="highlight-content">{book.rating} ⭐</span>
          </p>
          <p className="rent-status">
            Rental Status:{" "}
            <span className="highlight-content">{book.rentalStatus}</span>
          </p>
          {book.rentalStatus === "yes" && (
            <p className="rental-amount">
              Rental Amount:{" "}
              <span className="highlight-content">
                {" "}
                &#8377;{book.rentalAmountPerDay}
              </span>
            </p>
          )}
        </div>

        {rating === null ? (
          <div>
            <button
              className="rating-button"
              onClick={() => {
                setIsRatingVisible(true);
                setTempRating(0); // Reset the temporary rating to zero
              }}
            >
              Add your ratings
            </button>
          </div>
        ) : (
          <div>
            <div>Your Rating: {renderStars(rating)}</div>
            <button
              className="rating-button"
              onClick={() => {
                setIsRatingVisible(true);
                setTempRating(0); // Reset the temporary rating to zero
              }}
            >
              Change your ratings
            </button>
          </div>
        )}

        {isRatingVisible && (
          <div>
            <h3>Select your rating:</h3>
            <div>{renderStars(tempRating)}</div>
            <button onClick={handleSubmitRating}>Submit Rating</button>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default BookDescription;
