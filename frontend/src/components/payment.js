import React, { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import ShippingForm from "../pages/shippingForm";
const stripePromise = loadStripe(
  "pk_test_51QqwsbAGeV6F1Et8BrcjuvDcRkfxfQpmo2czomvaC1qs0nXn0XSit0Y7S0RARbGNw5wo6HTFJL0nNWXXSosQdamr00ppH0E1vg"
);

const Checkout = () => {
  const location = useLocation();

  const [sessionId, setSessionId] = useState(null);
  const [amount, setAmount] = useState(null);
  const payDetails = location.state || {};
  const [rentDetails, setRentDetails] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [shippingDetails, setShippingDetails] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
    if (payDetails) {
      let tempAmount = 0;
      if (payDetails.rent) {
        setRentDetails(payDetails.rent);
        tempAmount += payDetails.rent.amount;
      }
      if (payDetails.order) {
        tempAmount += payDetails.order.amount;
        setOrderDetails(payDetails.order);
      }
      setAmount(tempAmount);
    }
  }, [payDetails]);
  const createCheckoutSession = async () => {
    try {
      const response = await api.post(
        "http://localhost:5000/api/libraryself/user/payment",
        { amount, rentDetails, orderDetails, shippingDetails },
        { withCredentials: true }
      );
      const data = response.data;

      if (data.status === "success") {
        console.log("sessionId : ", data.sessionId);
        console.log(shippingDetails);
        setSessionId(data.sessionId);
      } else {
        alert("Session creation failed");
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      alert("Error creating checkout session");
    }
  };
  useEffect(() => {
    if (amount !== null && (orderDetails ? shippingDetails !== null : true)) {
      console.log(shippingDetails);
      createCheckoutSession();
    }
  }, [amount, orderDetails, shippingDetails]);

  if (!payDetails) {
    return (
      <div>Error: Amount not found! Try again with your payment later...</div>
    );
  }
  const handleClick = async () => {
    if (!sessionId) {
      alert("No session ID available.");
      return;
    }
    const stripe = await stripePromise;
    const { error } = await stripe.redirectToCheckout({ sessionId });

    if (error) {
      console.error("Error redirecting to checkout:", error);
      alert(error.message);
    }
  };

  const handleShippingSubmit = (shippingAddress, mobileNumber) => {
    setShippingDetails({ ...shippingAddress, mobileNumber });
  };

  return (
    <div>
      <h1>Checkout</h1>
      <p>Amount to pay: ${amount / 100}</p>
      {orderDetails ? (
        <div>
          {shippingDetails ? (
            <>
              <button onClick={handleClick}>Proceed to Payment</button>
            </>
          ) : (
            <ShippingForm onSubmit={handleShippingSubmit} />
          )}
        </div>
      ) : (
        <button onClick={handleClick}>Proceed to Payment</button>
      )}
    </div>
  );
};

const Payment = () => {
  return (
    <Elements stripe={stripePromise}>
      <Checkout />
    </Elements>
  );
};

export default Payment;
