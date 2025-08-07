import React, { useEffect, useState } from "react";
import api from "../services/api";
import axios from "axios";
import GetBooks from "../components/getBooks";
import Layout from "../components/layout";
import "../assets/styles/cart.css";
import { handleLike } from "../components/clickEvents";
import { useNavigate } from "react-router-dom";
  import { useLocation } from "react-router-dom";
const Cart = () => {
  const i = GetBooks();
  const [books, setBooks] = useState([i]);
  const [cartBooks, setcartBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);
  const [forOrderBooks, setForOrderBooks] = useState([]);
  const [forRentBooks, setForRentBooks] = useState([]);
  const [activeTab, setActiveTab] = useState("rent");
  const [rentalDays, setRentalDays] = useState({});
  const [orderQuantities, setOrderQuantities] = useState({});

  const [totalRentalAmount, setTotalRentalAmount] = useState(0);
  const [totalOrderAmount, settotalOrderAmount] = useState(0);
  // const [totalAmountFinal, setTotalRentalAmountFinal] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


const[SessionStorageUpdated,setSessionStorageUpdated]= useState(false);


  const handle_cart = async (bookId) => {
    try {
      const response = await axios.post(
        " http://localhost:5000/api/libraryself/user/addToCart",
        { bookId },
        { withCredentials: true }
      );
      console.log(response);
      setcartBooks((cartBooks) =>
        cartBooks.filter((book) => book._id !== bookId)
      );
      const updatedCart = cartBooks.filter((book) => book._id !== bookId);
      sessionStorage.setItem("cart", JSON.stringify(updatedCart));
      console.log("remove from cart");
    } catch (err) {
      console.log(err);
    }
  };

 const handleAddToRent = async (bookId) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/libraryself/user/addToRental",
      { bookId },
      { withCredentials: true }
    );
    console.log(response);

    setForRentBooks((prevBooks) => {
      const isAdded = !prevBooks.includes(bookId);
      const newRentBooks = isAdded
        ? [...prevBooks, bookId]
        : prevBooks.filter((id) => id !== bookId);

      sessionStorage.setItem("inRental", JSON.stringify(newRentBooks));

      // ✅ Handle default day assignment and total recalculation
      if (isAdded) {
        // Use callback so `newRentBooks` is in scope
        setRentalDays((prev) => {
          const updated = { ...prev, [bookId]: 1 };

          // Now recalculate total using up-to-date newRentBooks
          const newTotal = newRentBooks.reduce((total, id) => {
            const book = books.find((b) => b._id === id);
            return book ? total + (updated[id] || 1) * book.rentalAmountPerDay : total;
          }, 0);
          setTotalRentalAmount(newTotal);

          return updated;
        });
      } else {
        setRentalDays((prev) => {
          const updated = { ...prev };
          delete updated[bookId];

          const newTotal = newRentBooks.reduce((total, id) => {
            const book = books.find((b) => b._id === id);
            return book ? total + (updated[id] || 1) * book.rentalAmountPerDay : total;
          }, 0);
          setTotalRentalAmount(newTotal);

          return updated;
        });
      }

      return newRentBooks;
    });
  } catch (err) {
    console.log(err);
  }
};

  // const handleAddToOrder = async (bookId) => {
  //   try {
  //     const response = await axios.post(
  //       "http://localhost:5000/api/libraryself/user/addToOrder",
  //       { bookId },
  //       { withCredentials: true }
  //     );
  //     console.log(response);

  //     setForOrderBooks((prevBooks) => {
  //       const newOrderBooks = prevBooks.includes(bookId)
  //         ? prevBooks.filter((id) => id !== bookId)
  //         : [...prevBooks, bookId];

  //       sessionStorage.setItem("inOrder", JSON.stringify(newOrderBooks)); // Update sessionStorage after removing or adding
  //       return newOrderBooks;
  //     });
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };
const handleAddToOrder = async (bookId) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/libraryself/user/addToOrder",
      { bookId },
      { withCredentials: true }
    );
    console.log(response);

    setForOrderBooks((prevBooks) => {
      const isAdded = !prevBooks.includes(bookId);
      const newOrderBooks = isAdded
        ? [...prevBooks, bookId]
        : prevBooks.filter((id) => id !== bookId);

      sessionStorage.setItem("inOrder", JSON.stringify(newOrderBooks));

      if (isAdded) {
        // ✅ Set default quantity and update total
        setOrderQuantities((prevQuantities) => {
          const updated = { ...prevQuantities, [bookId]: 1 };

          // Now recalculate total using the updated list
          const newTotal = newOrderBooks.reduce((total, id) => {
            const book = books.find((b) => b._id === id);
            return book ? total + (updated[id] || 1) * book.purchaseCost : total;
          }, 0);

          settotalOrderAmount(newTotal);
          return updated;
        });
      } else {
        // ✅ Remove quantity and update total
        setOrderQuantities((prevQuantities) => {
          const updated = { ...prevQuantities };
          delete updated[bookId];

          const newTotal = newOrderBooks.reduce((total, id) => {
            const book = books.find((b) => b._id === id);
            return book ? total + (updated[id] || 1) * book.purchaseCost : total;
          }, 0);

          settotalOrderAmount(newTotal);
          return updated;
        });
      }

      return newOrderBooks;
    });
  } catch (err) {
    console.log(err);
  }
};



  const handleActiveTab = (tab) => {
    setActiveTab(tab);
  };
  const currentBookList = activeTab === "rent" ? forRentBooks : forOrderBooks;

  // const handleDaysChange = (bookId, days) => {
  //   setRentalDays((prevRentalDays) => {
  //     // Create a new rentalDays object, spreading the previous state to avoid overwriting.
  //     const newRentalDays = { ...prevRentalDays, [bookId]: days || 1 };

  //     console.log("Updated rentalDays inside handleDaysChange: ");
  //   });
  //   console.log("from handleDaysChange: " + rentalDays);

  //   const newTotalAmount = currentBookList.reduce((total, bookId) => {
  //     const book = books.find((book) => book._id === bookId);
  //     if (book && newRentalDays[bookId]) {
  //       return total + book.rentalAmountPerDay * newRentalDays[bookId];
  //     }
  //     return total;
  //   }, 0);
  //   setTotalRentalAmount(newTotalAmount);
  // };
  const handleDaysChange = (bookId, days) => {
    setRentalDays((prevRentalDays) => {
      const newRentalDays = { ...prevRentalDays, [bookId]: days || 1 };
      console.log("Updated rentalDays inside handleDaysChange:", newRentalDays);

      // Recalculate the total rental amount with latest rentalDays
      const newTotalAmount = currentBookList.reduce((total, bookId) => {
        const book = books.find((book) => book._id === bookId);
        if (book && newRentalDays[bookId]) {
          // Use newRentalDays instead of rentalDays
          return total + book.rentalAmountPerDay * newRentalDays[bookId];
        }
        return total;
      }, 0);

      setTotalRentalAmount(newTotalAmount);
      return newRentalDays; // Ensure state updates properly
    });
  };
  // const handleQuantityChange = (bookId, quantity) => {
  //   // const newOrderQuantities = { ...orderQuantities, [bookId]: quantity || 1 };
  //   // setOrderQuantities(newOrderQuantities);
  //   setOrderQuantities((preRecords) => {
  //     const newOrder = { ...preRecords, [bookId]: quantity || 1 };
  //     return newOrder;
  //   });
  //   let newTotalOrderAmount = 0;
  //   for (let bookId of forOrderBooks) {
  //     const book = books.find((b) => b._id === bookId);
  //     if (book) {
  //       const quantity = orderQuantities[bookId] || 1;
  //       newTotalOrderAmount += book.purchaseCost * quantity;
  //     }
  //   }
  //   settotalOrderAmount(newTotalOrderAmount);
  //   console.log(orderQuantities);
  // };
  const handleQuantityChange = (bookId, quantity) => {
    // Update orderQuantities and calculate the total order amount in the same place
    setOrderQuantities((prevRecords) => {
      const newOrderQuantities = { ...prevRecords, [bookId]: quantity || 1 };

      // Now calculate the new total order amount based on the updated quantities
      let newTotalOrderAmount = 0;
      for (let bookId of forOrderBooks) {
        const book = books.find((b) => b._id === bookId);
        if (book) {
          const qty = newOrderQuantities[bookId] || 1;
          newTotalOrderAmount += book.purchaseCost * qty;
        }
      }

      // Update the total order amount in the state
      settotalOrderAmount(newTotalOrderAmount);

      return newOrderQuantities;
    });
  };

  
  //fetch books from backend
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get("/books");
        if (response.data && response.data.data.books) {
          setBooks(response.data.data.books);
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
        setError(error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

const location = useLocation();



useEffect(() => {
  if (location.state?.reload) {
    const fetchBooks = async () => {
      try {
        const response = await api.get("/books");
        if (response.data && response.data.data.books) {
          setBooks(response.data.data.books);
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
        setError(error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks(); // manually trigger the fetch
    setSessionStorageUpdated((prev) => !prev); // trigger session reloads
  }
}, [location.state?.reload]);


  //get cart books
  useEffect(() => {
    if (books.length > 0) {
      const likedBookIds = sessionStorage.getItem("cart")
        ? JSON.parse(sessionStorage.getItem("cart"))
        : [];

      const filteredBooks = books.filter((book) =>
        likedBookIds.includes(book._id)
      );
      setcartBooks(filteredBooks);
    }
  }, [books,SessionStorageUpdated]);

  //get inretanls, inorders,likes
  useEffect(() => {
    const fetchSessionData = () => {

      const storedLikedBooks = sessionStorage.getItem("likes");
      const storedForOrderBooks = sessionStorage.getItem("inOrder");
      const storedForRentBooks = sessionStorage.getItem("inRental");
      setLikedBooks(storedLikedBooks ? JSON.parse(storedLikedBooks) : []);
      setForOrderBooks(
        storedForOrderBooks ? JSON.parse(storedForOrderBooks) : []
      );
      setForRentBooks(storedForRentBooks ? JSON.parse(storedForRentBooks) : []);
      setLoading(false);
      forRentBooks.forEach((bookId) => {
        handleDaysChange(bookId, 1);
      });
      forOrderBooks.forEach((bookId) => {
        handleQuantityChange(bookId, 1);
      });
       console.log(storedForRentBooks);
    };
    console.log("ftech data on revisit inrental, in order");
    console.log(forRentBooks);
    fetchSessionData();
  }, sessionStorage.getItem('inRentals'));


  //rentls days//order days -cal amount
  useEffect(() => {
    if (forRentBooks.length > 0) {
      forRentBooks.forEach((bookId) => {
        handleDaysChange(bookId, 1);
        console.log("Rentalling " + bookId);
        console.log("rental days" + rentalDays);
      });
    }

    if (forOrderBooks.length > 0) {
      forOrderBooks.forEach((bookId) => {
        handleQuantityChange(bookId, 1);
        console.log("ordered books" + bookId);
        console.log("ordered qty" + orderQuantities);
      });
    }
  }, [books,forOrderBooks,forRentBooks]);




  if (loading) return <div>Loading...</div>;
  if (error)
    return <div>Error: {error.message || "Unknown error occurred"}</div>;
//   const handle_cart = async (bookId) => {
//     try {
//       const response = await axios.post(
//         " http://localhost:5000/api/libraryself/user/addToCart",
//         { bookId },
//         { withCredentials: true }
//       );
//       console.log(response);
//       setcartBooks((cartBooks) =>
//         cartBooks.filter((book) => book._id !== bookId)
//       );
//       const updatedCart = cartBooks.filter((book) => book._id !== bookId);
//       sessionStorage.setItem("cart", JSON.stringify(updatedCart));
//       console.log("remove from cart");
//     } catch (err) {
//       console.log(err);
//     }
//   };

//  const handleAddToRent = async (bookId) => {
//   try {
//     const response = await axios.post(
//       "http://localhost:5000/api/libraryself/user/addToRental",
//       { bookId },
//       { withCredentials: true }
//     );
//     console.log(response);

//     setForRentBooks((prevBooks) => {
//       const isAdded = !prevBooks.includes(bookId);
//       const newRentBooks = isAdded
//         ? [...prevBooks, bookId]
//         : prevBooks.filter((id) => id !== bookId);

//       sessionStorage.setItem("inRental", JSON.stringify(newRentBooks));

//       // ✅ Handle default day assignment and total recalculation
//       if (isAdded) {
//         // Use callback so `newRentBooks` is in scope
//         setRentalDays((prev) => {
//           const updated = { ...prev, [bookId]: 1 };

//           // Now recalculate total using up-to-date newRentBooks
//           const newTotal = newRentBooks.reduce((total, id) => {
//             const book = books.find((b) => b._id === id);
//             return book ? total + (updated[id] || 1) * book.rentalAmountPerDay : total;
//           }, 0);
//           setTotalRentalAmount(newTotal);

//           return updated;
//         });
//       } else {
//         setRentalDays((prev) => {
//           const updated = { ...prev };
//           delete updated[bookId];

//           const newTotal = newRentBooks.reduce((total, id) => {
//             const book = books.find((b) => b._id === id);
//             return book ? total + (updated[id] || 1) * book.rentalAmountPerDay : total;
//           }, 0);
//           setTotalRentalAmount(newTotal);

//           return updated;
//         });
//       }

//       return newRentBooks;
//     });
//   } catch (err) {
//     console.log(err);
//   }
// };

//   // const handleAddToOrder = async (bookId) => {
//   //   try {
//   //     const response = await axios.post(
//   //       "http://localhost:5000/api/libraryself/user/addToOrder",
//   //       { bookId },
//   //       { withCredentials: true }
//   //     );
//   //     console.log(response);

//   //     setForOrderBooks((prevBooks) => {
//   //       const newOrderBooks = prevBooks.includes(bookId)
//   //         ? prevBooks.filter((id) => id !== bookId)
//   //         : [...prevBooks, bookId];

//   //       sessionStorage.setItem("inOrder", JSON.stringify(newOrderBooks)); // Update sessionStorage after removing or adding
//   //       return newOrderBooks;
//   //     });
//   //   } catch (err) {
//   //     console.log(err);
//   //   }
//   // };
// const handleAddToOrder = async (bookId) => {
//   try {
//     const response = await axios.post(
//       "http://localhost:5000/api/libraryself/user/addToOrder",
//       { bookId },
//       { withCredentials: true }
//     );
//     console.log(response);

//     setForOrderBooks((prevBooks) => {
//       const isAdded = !prevBooks.includes(bookId);
//       const newOrderBooks = isAdded
//         ? [...prevBooks, bookId]
//         : prevBooks.filter((id) => id !== bookId);

//       sessionStorage.setItem("inOrder", JSON.stringify(newOrderBooks));

//       if (isAdded) {
//         // ✅ Set default quantity and update total
//         setOrderQuantities((prevQuantities) => {
//           const updated = { ...prevQuantities, [bookId]: 1 };

//           // Now recalculate total using the updated list
//           const newTotal = newOrderBooks.reduce((total, id) => {
//             const book = books.find((b) => b._id === id);
//             return book ? total + (updated[id] || 1) * book.purchaseCost : total;
//           }, 0);

//           settotalOrderAmount(newTotal);
//           return updated;
//         });
//       } else {
//         // ✅ Remove quantity and update total
//         setOrderQuantities((prevQuantities) => {
//           const updated = { ...prevQuantities };
//           delete updated[bookId];

//           const newTotal = newOrderBooks.reduce((total, id) => {
//             const book = books.find((b) => b._id === id);
//             return book ? total + (updated[id] || 1) * book.purchaseCost : total;
//           }, 0);

//           settotalOrderAmount(newTotal);
//           return updated;
//         });
//       }

//       return newOrderBooks;
//     });
//   } catch (err) {
//     console.log(err);
//   }
// };



//   const handleActiveTab = (tab) => {
//     setActiveTab(tab);
//   };
//   const currentBookList = activeTab === "rent" ? forRentBooks : forOrderBooks;

//   // const handleDaysChange = (bookId, days) => {
//   //   setRentalDays((prevRentalDays) => {
//   //     // Create a new rentalDays object, spreading the previous state to avoid overwriting.
//   //     const newRentalDays = { ...prevRentalDays, [bookId]: days || 1 };

//   //     console.log("Updated rentalDays inside handleDaysChange: ");
//   //   });
//   //   console.log("from handleDaysChange: " + rentalDays);

//   //   const newTotalAmount = currentBookList.reduce((total, bookId) => {
//   //     const book = books.find((book) => book._id === bookId);
//   //     if (book && newRentalDays[bookId]) {
//   //       return total + book.rentalAmountPerDay * newRentalDays[bookId];
//   //     }
//   //     return total;
//   //   }, 0);
//   //   setTotalRentalAmount(newTotalAmount);
//   // };
//   const handleDaysChange = (bookId, days) => {
//     setRentalDays((prevRentalDays) => {
//       const newRentalDays = { ...prevRentalDays, [bookId]: days || 1 };
//       console.log("Updated rentalDays inside handleDaysChange:", newRentalDays);

//       // Recalculate the total rental amount with latest rentalDays
//       const newTotalAmount = currentBookList.reduce((total, bookId) => {
//         const book = books.find((book) => book._id === bookId);
//         if (book && newRentalDays[bookId]) {
//           // Use newRentalDays instead of rentalDays
//           return total + book.rentalAmountPerDay * newRentalDays[bookId];
//         }
//         return total;
//       }, 0);

//       setTotalRentalAmount(newTotalAmount);
//       return newRentalDays; // Ensure state updates properly
//     });
//   };
//   // const handleQuantityChange = (bookId, quantity) => {
//   //   // const newOrderQuantities = { ...orderQuantities, [bookId]: quantity || 1 };
//   //   // setOrderQuantities(newOrderQuantities);
//   //   setOrderQuantities((preRecords) => {
//   //     const newOrder = { ...preRecords, [bookId]: quantity || 1 };
//   //     return newOrder;
//   //   });
//   //   let newTotalOrderAmount = 0;
//   //   for (let bookId of forOrderBooks) {
//   //     const book = books.find((b) => b._id === bookId);
//   //     if (book) {
//   //       const quantity = orderQuantities[bookId] || 1;
//   //       newTotalOrderAmount += book.purchaseCost * quantity;
//   //     }
//   //   }
//   //   settotalOrderAmount(newTotalOrderAmount);
//   //   console.log(orderQuantities);
//   // };
//   const handleQuantityChange = (bookId, quantity) => {
//     // Update orderQuantities and calculate the total order amount in the same place
//     setOrderQuantities((prevRecords) => {
//       const newOrderQuantities = { ...prevRecords, [bookId]: quantity || 1 };

//       // Now calculate the new total order amount based on the updated quantities
//       let newTotalOrderAmount = 0;
//       for (let bookId of forOrderBooks) {
//         const book = books.find((b) => b._id === bookId);
//         if (book) {
//           const qty = newOrderQuantities[bookId] || 1;
//           newTotalOrderAmount += book.purchaseCost * qty;
//         }
//       }

//       // Update the total order amount in the state
//       settotalOrderAmount(newTotalOrderAmount);

//       return newOrderQuantities;
//     });
//   };

  const na = (data) => {
    const { rent, order } = data;
    console.log(rent, order);
    navigate("/user/cart/payment", { state: data });
  };




  return (
    <Layout>
      <section className="cart-elements">
        <section className="cart-book-cards">
          {cartBooks.map((book) => (
            <div className="card-description" key={book.isbn}>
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
                  <p className="rental-amount amount">
                    Rental Amount:
                    <span className="highlight-content">
                      {" "}
                      &#8377;{book.rentalAmountPerDay}
                    </span>
                  </p>
                )}
                <p className="amount">
                  MRP{" "}
                  <span className="highlight-content">
                    &#8377;{book.purchaseCost}
                  </span>
                </p>{" "}
              </div>
              <div className="description-content-cart-actions">
                <i
                  className={`fas fa-heart ft-icon ${
                    likedBooks.includes(book._id) ? "active-like" : ""
                  }`}
                  onClick={(event) => handleLike(event, book._id)}
                ></i>
                {book.rentalStatus === "yes" && (
                  <button
                    className="add-to-rent"
                    onClick={() => handleAddToRent(book._id)}
                  >
                    {forRentBooks.includes(book._id)
                      ? "Remove from Rentals"
                      : "Add to Rent"}
                  </button>
                )}
                {book.stock >= 1 && (
                  <button
                    disabled={book.stock <= 1}
                    className="add-to-rent"
                    onClick={() => {
                      handleAddToOrder(book._id);
                      console.log("Stock Value:", book.stock);
                    }}
                  >
                    {forOrderBooks.includes(book._id)
                      ? "Remove from Orders"
                      : "Add to Orders"}
                  </button>
                )}
                ;
                <button
                  className="remove-from-cart"
                  onClick={() => handle_cart(book._id)}
                >
                  Remove from cart
                </button>
              </div>
            </div>
          ))}
        </section>
        <section className="payment-section">
          <div className="rental-order-btn">
            <button
              onClick={() => handleActiveTab("rent")}
              className={activeTab === "rent" ? "active" : ""}
            >
              Rentals
            </button>
            <button
              onClick={() => handleActiveTab("order")}
              className={activeTab === "order" ? "active" : ""}
            >
              Orders
            </button>
          </div>
          <div className="payment-section-cards">
            <div>
              {Array.isArray(currentBookList) && currentBookList.length > 0 ? (
                currentBookList.map((bookId) => {
                  const tempBook = books.find((b) => b._id === bookId);

                  if (!tempBook) return null;

                  return (
                    <div
                      className={`payment-section-cards-card ${
                        currentBookList === forOrderBooks && tempBook.stock < 1
                          ? "blur"
                          : ""
                      }`}
                    >
                      <img
                        src={tempBook.imageUrl}
                        alt={tempBook.title}
                        className="book-card-img"
                      />
                      <div>
                        <p>{tempBook.title}</p>
                        <p className="author">-{tempBook.author}</p>
                        {activeTab === "rent" && (
                          <div className="tempBook-input-div">
                            <input
                              className="tempBook-input"
                              type="number"
                              min="1"
                              value={rentalDays[tempBook._id] || 1}
                              onChange={(e) =>
                                handleDaysChange(tempBook._id, e.target.value)
                              }
                              placeholder="Enter days"
                            />
                            <p>days</p>
                          </div>
                        )}
                        {activeTab === "order" && tempBook.stock > 0 ? (
                          <div>
                            <div className="tempBook-input-div">
                              <button
                                className="btn-inc-dec"
                                onClick={() =>
                                  handleQuantityChange(
                                    tempBook._id,
                                    Math.max(
                                      1,
                                      (orderQuantities[tempBook._id] || 1) - 1
                                    )
                                  )
                                }
                                disabled={orderQuantities[tempBook._id] <= 1}
                              >
                                -
                              </button>
                              <span>{orderQuantities[tempBook._id] || 1}</span>
                              <button
                                className="btn-inc-dec"
                                onClick={() =>
                                  handleQuantityChange(
                                    tempBook._id,
                                    Math.min(
                                      tempBook.stock,
                                      (orderQuantities[tempBook._id] || 1) + 1
                                    )
                                  )
                                }
                                disabled={
                                  orderQuantities[tempBook._id] >=
                                  tempBook.stock
                                }
                              >
                                +
                              </button>
                            </div>
                            <p>
                              Available Stock{" "}
                              <span style={{ color: "yellow" }}>
                                {tempBook.stock}
                              </span>
                            </p>
                          </div>
                        ) : null}

                        {activeTab === "rent" &&
                          rentalDays[tempBook._id] > 0 && (
                            <p
                              style={{ color: "black" }}
                              className="tempBook-cal-val"
                            >
                              Total
                              <span style={{ color: "yellow" }}>
                                &#8377;{" "}
                                {rentalDays[tempBook._id] *
                                  tempBook.rentalAmountPerDay}
                              </span>
                            </p>
                          )}
                        {activeTab === "rent" ? (
                          <p className="payment-card-amount-detail">
                            <span style={{ color: "yellow" }}>
                              &#8377;{tempBook.rentalAmountPerDay}
                            </span>{" "}
                            /day
                          </p>
                        ) : (
                          <p
                            style={{ color: "black" }}
                            className="payment-card-amount-detail"
                          >
                            MRP{" "}
                            <span style={{ color: "yellow" }}>
                              &#8377;{tempBook.purchaseCost}
                            </span>
                          </p>
                        )}
                      </div>
                      <i
                        className="fas fa-times ft-icon delete-icon"
                        onClick={() => {
                          if (currentBookList === forRentBooks) {
                            handleAddToRent(tempBook._id);
                          } else {
                            handleAddToOrder(tempBook._id);
                          }
                        }}
                      ></i>
                    </div>
                  );
                })
              ) : // <p style={{ color: "red " }}>No rented books available</p>
              activeTab === "rent" ? (
                <p style={{ color: "red" }}>No books for rentals</p>
              ) : (
                <p style={{ color: "red" }}>No books for orders</p>
              )}
            </div>
          </div>
          <div className="totals">
            <div className="rental-totals">
              Total Rental Amount - &#8377;{totalRentalAmount}
              <button
                className="btn-pay"
                onClick={() =>
                  na({
                    rent: { amount: totalRentalAmount, bookIdQnt: rentalDays },
                  })
                }
              >
                Pay
              </button>
            </div>
            <div className="order-totals">
              Total Order Amount - &#8377;{totalOrderAmount}
              <button
                className="btn-pay"
                onClick={() =>
                  na({
                    order: {
                      amount: totalOrderAmount,
                      bookIdQnt: orderQuantities,
                    },
                  })
                }
              >
                pay
              </button>
            </div>
            <div className="order-totals">
              Total - &#8377;{totalRentalAmount + totalOrderAmount}
              <button
                className="btn-pay"
                onClick={() =>
                  na({
                    rent: { amount: totalRentalAmount, bookIdQnt: rentalDays },
                    order: {
                      amount: totalOrderAmount,
                      bookIdQnt: orderQuantities,
                    },
                  })
                }
              >
                pay
              </button>
            </div>
          </div>
        </section>
      </section>
    </Layout>
  );
};

export default Cart;



//If you navigate from your PaymentSuccess page back to Cart, and your Cart’s useEffect for fetching books doesn’t run, here’s why:

// React Router & Component Mounting
// React Router typically keeps components mounted if you navigate without a full page reload.

// If your Cart component was already mounted before going to PaymentSuccess, then when you go back, it doesn't remount, so the useEffect with [] deps (runs only on mount) does NOT run again.

// Hence, books are not fetched again, and your useEffect won’t rerun.