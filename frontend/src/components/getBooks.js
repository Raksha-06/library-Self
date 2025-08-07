import React, { useState, useEffect } from "react";
import api from "../services/api";

const GetBooks = () => {
  const [Books, setBooks] = useState([]);
  useEffect(() => {
    api
      .get("/books")
      .then((response) => {
        if (response.data && response.data.data.books) {
          setBooks(response.data.data.books);
        } else {
          setBooks([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setBooks([]);
      });
    // Retrieve cart data from sessionStorage
  }, []);
  return Books;
};
export default GetBooks;



const GetPDF= () => {
  const [Books, setBooks] = useState([]);

  return Books;
};
