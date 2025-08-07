import React, { useState } from "react";
import "../assets/styles/shipping.css";

const ShippingForm = ({ onSubmit }) => {
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [mobileNumber, setMobileNumber] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !shippingAddress.street ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.zip ||
      !shippingAddress.country ||
      !mobileNumber
    ) {
      setError("Please fill in all fields.");
      return;
    }
    onSubmit(shippingAddress, mobileNumber);
  };

  return (
    <form onSubmit={handleSubmit} className="pay-form">
      {" "}
      {/* Use the correct class name */}
      <h2>Enter Shipping Address</h2>
      <label>
        Street:
        <input
          type="text"
          name="street"
          value={shippingAddress.street}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        City:
        <input
          type="text"
          name="city"
          value={shippingAddress.city}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        State:
        <input
          type="text"
          name="state"
          value={shippingAddress.state}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Zip:
        <input
          type="text"
          name="zip"
          value={shippingAddress.zip}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Country:
        <input
          type="text"
          name="country"
          value={shippingAddress.country}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Mobile Number:
        <input
          type="text"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
        />
      </label>
      <br />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Proceed to Payment</button>
    </form>
  );
};

export default ShippingForm;
