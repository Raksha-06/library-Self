import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import "../assets/styles/signInUp.css";
import Layout from "../components/layout";
import api from "../services/api";
import { useAuth } from "../assets/auth/userauth";

const config = {
  headers: {
    "Content-Type": "application/json",
    // Include any other necessary headers, e.g., Authorization tokens
  },
  withCredentials: true,
};

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // Access the login, logout and isAuthenticated from context

  // Handle the login process
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/signIn", // Use relative path for the API request
        {
          emailId: email,
          password: password,
        },
        config
      );

      if (response.data.status === "success") {
        const token = response.data.token; // Assuming the response contains a token
        console.log("from sign in", response.data.data, token);
        await login(response.data.data, token); // Use the login function from context to store the token
        navigate("/user/HomeDashBoard"); // Navigate after successful login
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError("Login failed. Please try again.");
    }
  };
  return (
    <Layout>
      <div className="signIn" onSubmit={handleLogin}>
        <form className="Form">
          <h1>Sign In</h1>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* <label class="checkBox">
            <input type="checkbox" name="remember" />
            Remember Me
          </label> */}
          <button type="submit">Submit</button>
          {error && <div style={{ color: "yellow" }}>{error}</div>}
          <p className="sigUpOpt">
            Do not have an account?
            <Link to="/user/signUp" className="sigupTxt">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </Layout>
  );
};

export default SignIn;
