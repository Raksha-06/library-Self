import React, { useState } from "react";
import axios from "axios";
import Layout from "../components/layout";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../assets/auth/userauth";
const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    username: "",
    password: "",
    passwordConfirm: "",
    terms: false, // Track whether terms and conditions are accepted
    newsletter: false,
  });

  const [error, setError] = useState("");
  const [termsError, setTermsError] = useState(""); // Track terms error

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateForm = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.username ||
      !formData.password ||
      !formData.passwordConfirm
    ) {
      setError("Please fill in all required fields.");
      return false;
    }

    if (formData.password !== formData.passwordConfirm) {
      setError("Passwords do not match.");
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email.");
      return false;
    }

    if (!formData.terms) {
      setTermsError("You must agree to the terms and conditions to proceed.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return; // If validation fails, do not proceed

    try {
      // Prepare the request body to match Postman structure
      const requestBody = {
        username: formData.username,
        name: formData.name,
        emailId: formData.email,
        password: formData.password,
        dob: formData.dob,
        passwordConfirm: formData.passwordConfirm,
      };

      const response = await axios.post(
        "http://localhost:5000/api/libraryself/user/signUp",
        requestBody,
        { withCredentials: true }
      );
      if (response.data.status === "success") {
        const token = response.data.token;
        console.log("from sign in", response.data.data, token);
        await login(response.data.data, token);
        navigate("/user/HomeDashBoard");
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during sign up:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="signUp">
        <form className="Form" onSubmit={handleSubmit}>
          <h1>Create Account</h1>

          {/* Full Name */}
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />

          {/* Email Address */}
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />

          {/* Date of Birth */}
          <label htmlFor="dob">Date of Birth</label>
          <input
            type="date"
            id="dob"
            name="dob"
            value={formData.dob}
            onChange={handleInputChange}
          />

          {/* Username */}
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            required
          />

          {/* Password */}
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          {/* Confirm Password */}
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="passwordConfirm"
            value={formData.passwordConfirm}
            onChange={handleInputChange}
            required
          />

          {/* Terms and Conditions */}
          <label htmlFor="terms" className="checkBox">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={formData.terms}
              onChange={handleInputChange}
              required
            />
            I agree to the <a href="/terms">Terms and Conditions</a> and{" "}
            <a href="/privacy-policy">Privacy Policy</a>
          </label>
          {/* Display Terms Error */}
          {termsError && <p className="error">{termsError}</p>}

          {/* Newsletter Subscription */}
          <label htmlFor="newsletter" className="checkBox">
            <input
              type="checkbox"
              id="newsletter"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleInputChange}
            />
            Subscribe to our newsletter
          </label>

          {/* Display General Error */}
          {error && <p className="error">{error}</p>}

          {/* Submit Button */}
          <button type="submit">Create Account</button>
        </form>
      </div>
    </Layout>
  );
};

export default SignUp;
