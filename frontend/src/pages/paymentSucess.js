// import React, { useEffect } from "react";
// import axios from "axios";
// import Layout from "../components/layout";

// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";




// const PaymentSuccess = () => {
// const navigate = useNavigate();
//   useEffect(() => {
//     // Function to safely parse sessionStorage values
//     const safeParse = (key) => {
//       const storedData = sessionStorage.getItem(key);
//       try {
//         return storedData ? JSON.parse(storedData) : []; // Return empty array if no data or invalid
//       } catch (error) {
//         console.error(`Error parsing ${key}:`, error);
//         return []; // Return empty array if JSON parsing fails
//       }
//     };

//     // Async function to fetch data from the backend
//     const fetchData = async () => {
//       try {
//         // Make the API request to fetch inOrder and inRental
//         const response = await axios.get(
//           "http://localhost:5000/api/libraryself/user/getInCartInRentalInorders",
//           { withCredentials: true }
//         );

//         console.log("Response:", response);

//         // Ensure the response contains valid data
//         if (response && response.data) {
//           const { inOrder, inRental,inCart } = response.data.data;
// console.log(response.data);
// console.log("here ", inOrder);
// console.log("here ", inRental);
// console.log("here ", inCart);

//           // Store inRental and inOrder in sessionStorage if they are not empty
//           if (inRental && inRental.length > 0) {
//             sessionStorage.setItem("inRental", JSON.stringify(inRental));
//           }

//           if (inOrder && inOrder.length > 0) {
//             sessionStorage.setItem("inOrder", JSON.stringify(inOrder));
//           }
//           if(inCart && inCart.length>0){
//              sessionStorage.setItem("cart", JSON.stringify(inCart));
//         }

//           }   
//           // window.dispatchEvent(new Event("storageUpdated"));
//       } catch (err) {
//         console.error("Error fetching rental orders:", err);
//         alert("Failed to fetch rental data. Please try again later!");
//       }
//     };

//     // Fetch the data from the API
//     (async () => {
//   await fetchData();

//   const storedInRental = safeParse("inRental");
//   const storedInOrder = safeParse("inOrder");

//   console.log("Fetched inRental:", storedInRental);
//   console.log("Fetched inOrder:", storedInOrder);
// })();


//     // Parse the data from sessionStorage
//     const storedInRental = safeParse("inRental");
//     const storedInOrder = safeParse("inOrder");

//     console.log("Fetched inRental:", storedInRental);
//     console.log("Fetched inOrder:", storedInOrder);
//   }, []);

//   const handleOkClick = () => {
//   navigate("/user/cart", { state: { reload: true } });
// };


//   return (
//     <Layout>
//       <div>

//         <h1>Payment Sucessfull!!</h1>
        
// {/* <Link to="/user/HomeDashboard">
//   <button type="button">Ok</button>
// </Link> */}
// <button type="button" onClick={handleOkClick}>
//   OK
// </button>

//       </div>
//     </Layout>
//   );
// };
// export default PaymentSuccess;


import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const [isSessionReady, setIsSessionReady] = useState(false); // 👈 flag for when to show button
  const navigate = useNavigate();

  useEffect(() => {
    const safeParse = (key) => {
      try {
        const data = sessionStorage.getItem(key);
        return data ? JSON.parse(data) : [];
      } catch (err) {
        console.error(`Failed to parse sessionStorage for key: ${key}`, err);
        return [];
      }
    };

    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/libraryself/user/getInCartInRentalInorders",
          { withCredentials: true }
        );

        const { inOrder, inRental, inCart } = response.data?.data || {};

        if (Array.isArray(inRental)) {
          sessionStorage.setItem("inRental", JSON.stringify(inRental));
        }

        if (Array.isArray(inOrder)) {
          sessionStorage.setItem("inOrder", JSON.stringify(inOrder));
        }

        if (Array.isArray(inCart)) {
          sessionStorage.setItem("cart", JSON.stringify(inCart));
        }

        // ✅ Confirm update by re-parsing (optional)
        console.log("Stored inRental:", safeParse("inRental"));
        console.log("Stored inOrder:", safeParse("inOrder"));

        // ✅ Show the OK button now
        setIsSessionReady(true);
      } catch (err) {
        console.error("Error updating session storage:", err);
        alert("Something went wrong while fetching updated data.");
      }
    };

    fetchData();
  }, []);

  return (
    <Layout>
      <div style={{ textAlign: "center", paddingTop: "3rem" }}>
        <h1>✅ Payment Successful!</h1>

        {isSessionReady ? (
          <button
            type="button"
            onClick={() => navigate("/user/cart", { state: { reload: true } })}
          >
            OK
          </button>
        ) : (
          <p>Updating your cart and rentals...</p>
        )}
      </div>
    </Layout>
  );
};

export default PaymentSuccess;


//(will it run, and sessionstorage get fixed, even after navigation to other link?)
// ⚠️ When can issues happen?
// Only if:

// The API call is still in progress, and

// The user navigates away before it completes, and

// You never reach the setItem() lines.

// Then yes, the session storage won't get updated — because your fetchData() function was cut off mid-way.