//zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz
import React, { useEffect, useState } from "react";

import BookListRentals from "../components/rentalBook";
import Layout from "../components/layout";
import axios from "axios";
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchOrdersWithBooks = async () => {
    try {
      setLoading(true);

      const OrderRes = await axios.get(
        "http://localhost:5000/api/libraryself/user/getMyOrders",
        { withCredentials: true }
      );

     
      const orderList = OrderRes.data?.orders || [];
      setOrders(orderList);
       console.log("orderlist",orderList);
      
    } catch (err) {
      console.error("Error fetching rentals:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  fetchOrdersWithBooks();
}, []);


  if (loading) return <div>Loading...</div>;
  if (error)
    return <div>Error: {error.message || "Unknown error occurred"}</div>;
return orders.length === 0 ? (
  <Layout>
    <p>No Orders :(</p>
  </Layout>
) : (
  <BookListRentals
    books={orders}
    sectionClassName="container-dir-col-view-all"
    isRentalSection={true}
  />
);
};

export default Orders;