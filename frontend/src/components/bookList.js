// import React from "react";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "../assets/styles/userdb.css";
// import Layout from "./layout";
// import { handleLike, handleCart } from "./clickEvents";

// const BookList = ({ books, sectionClassName }) => {
//   const [likedBooks, setLikedBooks] = useState([]);
//   const [cartBooks, setCartBooks] = useState([]);
//   useEffect(() => {
//     const storedLikedBooks = sessionStorage.getItem("likedBooks");
//     const storedCartBooks = sessionStorage.getItem("cartBooks");

//     setLikedBooks(storedLikedBooks ? JSON.parse(storedLikedBooks) : []);
//     setCartBooks(storedCartBooks ? JSON.parse(storedCartBooks) : []);
//   }, []);
//   return (
//     <Layout>
//       <section className={sectionClassName}>
//         {books.map((book) => (
//           <div className="cards-usd" key={book.isbn}>
//             <Link to={`/book/${book.isbn}`}>
//               <div className="description">
//                 <img
//                   src={book.imageUrl}
//                   alt={book.title}
//                   className="book-card-img"
//                 />
//                 <div className="description-content">
//                   <p className="book-title">{book.title}</p>
//                   <p className="author">{book.author}</p>
//                   <p className="genre">Genre {book.genre}</p>
//                   <p className="ratings">
//                     Ratings{" "}
//                     <span className="highlight-content">{book.rating} ⭐</span>
//                   </p>
//                   <p className="rent-status">
//                     Rental Status :
//                     <span className="highlight-content">
//                       {book.rentalStatus}
//                     </span>
//                   </p>
//                   {book.rentalStatus === "yes" && (
//                     <p className="rental-amount">
//                       Rental Amount:
//                       <span className="highlight-content">
//                         {" "}
//                         &#8377;{book.rentalAmountPerDay}
//                       </span>
//                     </p>
//                   )}
//                 </div>
//               </div>
//               <div className="description-footer">
//                 <p>
//                   MPR{" "}
//                   <span className="highlight-content">
//                     &#8377;{book.purchaseCost}
//                   </span>
//                 </p>
//                 <div className="description-footer-icon">
//                   <i
//                     className={`fas fa-shopping-cart ft-icon ${
//                       cartBooks.includes(book._id) ? "active-cart" : ""
//                     }`}
//                     onClick={(event) => handleCart(event, book._id)}
//                   ></i>
//                   <i
//                     className={`fas fa-heart ft-icon ${
//                       likedBooks.includes(book._id) ? "active-like" : ""
//                     }`}
//                     onClick={(event) => handleLike(event, book._id)}
//                   ></i>
//                 </div>
//               </div>
//             </Link>
//           </div>
//         ))}
//       </section>
//     </Layout>
//   );
// };

// export default BookList;

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import "../assets/styles/userdb.css";
// import Layout from "./layout";
// import { useNavigate } from "react-router-dom";

// const BookList = ({ books, sectionClassName }) => {
//   const [likedBooks, setLikedBooks] = useState([]);
//   const [cartBooks, setCartBooks] = useState([]);
//   const [loading, setLoading] = useState(true); // To manage loading state
//   const navigate = useNavigate();
//   useEffect(() => {
//     const fetchSessionData = () => {
//       const storedLikedBooks = sessionStorage.getItem("likes");
//       const storedCartBooks = sessionStorage.getItem("cart");

//       // Set the state with session data
//       setLikedBooks(storedLikedBooks ? JSON.parse(storedLikedBooks) : []);
//       setCartBooks(storedCartBooks ? JSON.parse(storedCartBooks) : []);

//       // Set loading to false after sessionStorage has been read
//       setLoading(false);
//     };

//     fetchSessionData();
//   }, []); // Empty dependency array to run only once on mount

//   // If the component is still loading, render a loading state
//   if (loading) {
//     return <div>Loading...</div>; // Or you can render a spinner or empty state
//   }

//   ////
//   const getCartBooksFromSession = () => {
//     const cartBooks = sessionStorage.getItem("cart");
//     return cartBooks ? JSON.parse(cartBooks) : [];
//   };
//   const getLikedBooksFromSession = () => {
//     const likedBooks = sessionStorage.getItem("likes");
//     return likedBooks ? JSON.parse(likedBooks) : [];
//   };

//   // Handle Like Button Click
//   const handleLike = async (event, bookId) => {
//     event.preventDefault();
//     event.stopPropagation();
//     const icon = event.currentTarget;
//     let likedBooks = getLikedBooksFromSession();
//     if (likedBooks.includes(bookId)) {
//       likedBooks = likedBooks.filter((id) => id !== bookId);
//     } else {
//       likedBooks.push(bookId);
//     }
//     sessionStorage.setItem("likes", JSON.stringify(likedBooks));
//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/libraryself/user/addLikes",
//         { bookId },
//         { withCredentials: true }
//       );
//       console.log("like button clicked:", response.data);
//       icon.classList.toggle("active-like");
//     } catch (err) {
//       console.error("Eror adding to likes", err);
//       sessionStorage.setItem(
//         "likes",
//         JSON.stringify(getLikedBooksFromSession())
//       );
//       alert("Something went wrong!!Please try afain..later!!!");
//     }
//   };

//   // Handle Cart Button Click
//   const handleCart = async (event, bookId) => {
//     event.preventDefault();
//     event.stopPropagation();

//     const icon = event.currentTarget;

//     // Fetch the latest cart state before any changes
//     let cartBooks = getCartBooksFromSession();
//     if (cartBooks.includes(bookId)) {
//       cartBooks = cartBooks.filter((id) => id !== bookId);
//     } else {
//       cartBooks.push(bookId);
//     }
//     sessionStorage.setItem("cart", JSON.stringify(cartBooks));

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/libraryself/user/addToCart",
//         { bookId },
//         { withCredentials: true }
//       );
//       console.log("Cart button clicked:", response.data);
//       icon.classList.toggle("active-cart");
//     } catch (error) {
//       console.error("Error adding to cart:", error);
//       sessionStorage.setItem("cart", JSON.stringify(getCartBooksFromSession()));
//       alert("Something went wrong! Please try again.");
//     }
//   };

//   const handleNavigation = (book) => {
//     navigate(`/book/${book.isbn}`, { state: { book } });
//   };
//   return (
//     <Layout>
//       <section className={sectionClassName}>
//         {books.map((book) => (
//           <div
//             className="cards-usd"
//             key={book.isbn}
//             onClick={() => handleNavigation(book)}
//           >
//             {/* <Link
//               to={{
//                 pathname: `/book/${book.isbn}`,
//                 state: { book },
//               }}
//             > */}
//             <div className="description">
//               <img
//                 src={book.imageUrl}
//                 alt={book.title}
//                 className="book-card-img"
//               />
//               <div className="description-content">
//                 <p className="book-title">{book.title}</p>
//                 <p className="author">{book.author}</p>
//                 <p className="genre">
//                   <span className="highlight-content">Genre </span>
//                   {book.genre}
//                 </p>
//                 <p className="ratings">
//                   Ratings{" "}
//                   <span className="highlight-content">{book.rating} ⭐</span>
//                 </p>
//                 <p className="rent-status">
//                   Rental Status :
//                   <span className="highlight-content">{book.rentalStatus}</span>
//                 </p>
//                 {book.rentalStatus === "yes" && (
//                   <p className="rental-amount">
//                     Rental Amount:
//                     <span className="highlight-content">
//                       {" "}
//                       &#8377;{book.rentalAmountPerDay}
//                     </span>
//                   </p>
//                 )}
//               </div>
//             </div>
//             <div className="description-footer">
//               <p>
//                 MPR{" "}
//                 <span className="highlight-content">
//                   &#8377;{book.purchaseCost}
//                 </span>
//               </p>
//               <div className="description-footer-icon">
//                 <i
//                   className={`fas fa-shopping-cart ft-icon ${
//                     cartBooks.includes(book._id) ? "active-cart" : ""
//                   }`}
//                   onClick={(event) => handleCart(event, book._id)}
//                 ></i>
//                 <i
//                   className={`fas fa-heart ft-icon ${
//                     likedBooks.includes(book._id) ? "active-like" : ""
//                   }`}
//                   onClick={(event) => handleLike(event, book._id)}
//                 ></i>
//               </div>
//             </div>
//             {/* </Link> */}
//           </div>
//         ))}
//       </section>
//     </Layout>
//   );
// };

// export default BookList;

// ////tsnhy,ingi,pasipaiyu,thracha,jeera..soaked...grind..veelam
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/userdb.css";
import Layout from "./layout";
import { handleLike, handleCart } from "./clickEvents";

const BookList = ({ books, sectionClassName }) => {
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

  const handleNavigation = (book) => {
    navigate(`/book/${book.isbn}`, { state: { book } });
  };

  return (
    <Layout>
      <section className={sectionClassName}>
        {books.map((book) => (
          <div
            className="cards-usd"
            key={book.isbn}
            onClick={() => handleNavigation(book)}
          >
            <div className="description">
              <img
                src={book.imageUrl}
                alt={book.title}
                className="book-card-img"
              />
              <div className="description-content">
                <p className="book-title">{book.title}</p>
                <p className="author">
                  {" "}
                  <span className="highlight-content">by </span>
                  {book.author}
                </p>
                <p className="genre">
                  <span className="highlight-content">Genre </span>
                  {book.genre}
                </p>
                <p className="ratings">
                  Ratings{" "}
                  <span className="highlight-content">{book.rating} ⭐</span>
                </p>
                <p className="rent-status">
                  Rental Status :
                  <span className="highlight-content">{book.rentalStatus}</span>
                </p>
                {book.rentalStatus === "yes" && (
                  <p className="rental-amount">
                    Rental Amount:
                    <span className="highlight-content">
                      {" "}
                      &#8377;{book.rentalAmountPerDay}
                    </span>
                  </p>
                )}
              </div>
            </div>
            <div className="description-footer">
              <p>
                MPR{" "}
                <span className="highlight-content">
                  &#8377;{book.purchaseCost}
                </span>
              </p>
              <div className="description-footer-icon">
                <i
                  className={`fas fa-shopping-cart ft-icon ${
                    cartBooks.includes(book._id) ? "active-cart" : ""
                  }`}
                  onClick={(event) => handleCart(event, book._id)}
                ></i>
                <i
                  className={`fas fa-heart ft-icon ${
                    likedBooks.includes(book._id) ? "active-like" : ""
                  }`}
                  onClick={(event) => handleLike(event, book._id)}
                ></i>
              </div>
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

export default BookList;
