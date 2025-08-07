// clickEvents.js
import axios from "axios";

// Fetch cartBooks from session storage
const getCartBooksFromSession = () => {
  const cartBooks = sessionStorage.getItem("cart");
  return cartBooks ? JSON.parse(cartBooks) : [];
};

// Fetch likedBooks from session storage
const getLikedBooksFromSession = () => {
  const likedBooks = sessionStorage.getItem("likes");
  return likedBooks ? JSON.parse(likedBooks) : [];
};

// Handle Like Button Click
export const handleLike = async (event, bookId) => {
  event.preventDefault();
  event.stopPropagation();
  const icon = event.currentTarget;
  let likedBooks = getLikedBooksFromSession();
  if (likedBooks.includes(bookId)) {
    likedBooks = likedBooks.filter((id) => id !== bookId);
  } else {
    likedBooks.unshift(bookId); // Add new ID at the beginning
  }
  sessionStorage.setItem("likes", JSON.stringify(likedBooks));
  try {
    const response = await axios.post(
      "http://localhost:5000/api/libraryself/user/addLikes",
      { bookId },
      { withCredentials: true }
    );
    console.log("like button clicked:", response.data);
    icon.classList.toggle("active-like");
  } catch (err) {
    console.error("Error adding to likes", err);
    sessionStorage.setItem("likes", JSON.stringify(getLikedBooksFromSession()));
    alert("Something went wrong!!Please try again later!");
  }
};

// Handle Cart Button Click
export const handleCart = async (event, bookId) => {
  event.preventDefault();
  event.stopPropagation();
  const icon = event.currentTarget;
  let cartBooks = getCartBooksFromSession();
  if (cartBooks.includes(bookId)) {
    cartBooks = cartBooks.filter((id) => id !== bookId);
  } else {
    cartBooks.unshift(bookId); // Add new ID at the beginning
  }
  sessionStorage.setItem("cart", JSON.stringify(cartBooks));

  try {
    const response = await axios.post(
      "http://localhost:5000/api/libraryself/user/addToCart",
      { bookId },
      { withCredentials: true }
    );
    console.log("Cart button clicked:", response.data);
    icon.classList.toggle("active-cart");
  } catch (error) {
    console.error("Error adding to cart:", error);
    sessionStorage.setItem("cart", JSON.stringify(getCartBooksFromSession()));
    alert("Something went wrong! Please try again later!");
  }
};
