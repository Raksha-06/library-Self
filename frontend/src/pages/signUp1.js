// import React, { useState } from "react";
// import axios from "axios"; // Assuming you're using axios for HTTP requests
// import Layout from "../components/layout"; // Make sure the Layout component is imported properly

// const SignUp = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     dob: "",
//     username: "",
//     password: "",
//     passwordConfirm: "",
//     // terms: false,
//     // newsletter: false,
//   });
//   const [error, setError] = useState("");
//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };
//   const validateForm = () => {
//     if (
//       !formData.fullName ||
//       !formData.email ||
//       !formData.username ||
//       !formData.password ||
//       !formData.confirmPassword ||
//       !formData.terms
//     ) {
//       setError("Please fill in all required fields and agree to the terms.");
//       return false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match.");
//       return false;
//     }

//     if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       setError("Please enter a valid email.");
//       return false;
//     }

//     return true;
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) return; // If validation fails, do not proceed

//     try {
//       console.log(formData);
//       const response = await axios.post(
//         "http://localhost:5000/api/libraryself/user/signUp",
//         formData,
//         {
//           Credentials: true,
//         }
//       );
//       console.log("Sign up successful:", response.data);
//       // Handle success (e.g., redirect to login page or show success message)
//     } catch (error) {
//       console.error("Error during sign up:", error);
//       setError("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <Layout>
//       <div className="signUp">
//         <form className="Form" onSubmit={handleSubmit}>
//           <h1>Create Account</h1>
//           {/* Full Name */}
//           <label htmlFor="fullName">Full Name</label>
//           <input
//             type="text"
//             id="fullName"
//             name="fullName"
//             value={formData.name}
//             onChange={handleInputChange}
//             required
//           />
//           {/* Email Address */}
//           <label htmlFor="email">Email Address</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleInputChange}
//             required
//           />
//           {/* Phone Number
//           <label htmlFor="phone">Phone Number</label>
//           <input
//             type="tel"
//             id="phone"
//             name="phone"
//             value={formData.phone}
//             onChange={handleInputChange}
//           /> */}
//           {/* Date of Birth */}
//           <label htmlFor="dob">Date of Birth</label>
//           <input
//             type="date"
//             id="dob"
//             name="dob"
//             value={formData.dob}
//             onChange={handleInputChange}
//           />
//           {/* Username */}
//           <label htmlFor="username">Username</label>
//           <input
//             type="text"
//             id="username"
//             name="username"
//             value={formData.username}
//             onChange={handleInputChange}
//             required
//           />
//           {/* Password */}
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={formData.password}
//             onChange={handleInputChange}
//             required
//           />
//           {/* Confirm Password */}
//           <label htmlFor="confirmPassword">Confirm Password</label>
//           <input
//             type="password"
//             id="confirmPassword"
//             name="confirmPassword"
//             value={formData.passwordConfirm}
//             onChange={handleInputChange}
//             required
//           />
//           {/* Terms and Conditions */}
//           <label htmlFor="terms" className="checkBox">
//             <input
//               type="checkbox"
//               id="terms"
//               name="terms"
//               checked={formData.terms}
//               onChange={handleInputChange}
//               required
//             />
//             I agree to the <a href="/terms">Terms and Conditions</a> and{" "}
//             <a href="/privacy-policy">Privacy Policy</a>
//           </label>
//           {/* Newsletter Subscription */}
//           <label htmlFor="newsletter" className="checkBox">
//             <input
//               type="checkbox"
//               id="newsletter"
//               name="newsletter"
//               checked={formData.newsletter}
//               onChange={handleInputChange}
//             />
//             Subscribe to our newsletter
//           </label>
//           {/* Display Error */}
//           {error && <p className="error">{error}</p>}
//           {/* Submit Button */}
//           <button type="submit">Create Account</button>
//         </form>
//       </div>
//     </Layout>
//   );
// };

// export default SignUp;
