import React, { useState } from "react";

function SignInPage() {
  // State to store email and password input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(""); // State to store the "Hi" message

  // Handle email input change
  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  // Handle password input change
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    // Simple validation for empty fields
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Reset the error message if validation is successful
    setError("");

    // Simulate a successful login and print "Hi" on the screen
    setMessage(`Hi, ${email.split("@")[0]}!`); // Use the part before the '@' symbol from email for personalization
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "0 auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Sign In
        </button>
      </form>

      {/* Display the "Hi" message after successful sign-in */}
      {message && (
        <p style={{ marginTop: "20px", fontSize: "18px", color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default SignInPage;
