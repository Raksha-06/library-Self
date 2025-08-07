import React, { useState, useEffect } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../assets/styles/signInUp.css";
import "../assets/styles/userdb.css";
import Layout from "../components/layout";
import BookList from "../components/bookList";
//aaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

const UserDashBoard = () => {
  const [books, setBooks] = useState([]);

  const listNames = ["Your Rentals", "Recommondations for you", "New Releseas"];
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
  }, []);

  return (
    <Layout>
      {listNames.map((listName, index) => (
        <div key={index}>
          {" "}
          <div className="container-name">
            <h1 className="header-text">{listName}</h1>
            <Link to={`/user/view-all/${listName}`}>
              View All <i className="fas fa-chevron-right"></i>
            </Link>
          </div>
          <BookList books={books} sectionClassName="container-dir-row" />
        </div>
      ))}
    </Layout>
  );
};

export default UserDashBoard;
