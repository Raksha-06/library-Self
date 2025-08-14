import React, { useEffect, useState } from "react";
import api from "../services/api";
import BookListRentals from "../components/rentalBook";
import axios from "axios";
import Layout from "../components/layout";

const Rentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchRentalsWithBooks = async () => {
    try {
      setLoading(true);

      const rentalRes = await axios.get(
        "http://localhost:5000/api/libraryself/user/getMyRentals",
        { withCredentials: true }
      );

     
      const rentalList = rentalRes.data?.rentals || [];
      setRentals(rentalList);
       console.log("retnallist",rentalList);
      
    } catch (err) {
      console.error("Error fetching rentals:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  fetchRentalsWithBooks();
}, []);


  if (loading) return <div>Loading...</div>;
  if (error)
    return <div>Error: {error.message || "Unknown error occurred"}</div>;
  
return rentals.length === 0 ? (
  <Layout>
    <p>No rentals :(</p>
  </Layout>
) : (
  <BookListRentals
    books={rentals}
    sectionClassName="container-dir-col-view-all"
    isRentalSection={true}
  />
);

};

export default Rentals;
