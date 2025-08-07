import React, { createContext, useState, useEffect, useContext } from "react";
import Cookie from "js-cookie";
import { jwtDecode } from "jwt-decode";

// Create the AuthContext to hold the user's authentication state
export const AuthContext = createContext();

// AuthProvider component to provide authentication state to the rest of the app
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Function to check if the token is expired
  const isTokenExpired = (token) => {
    if (!token) {
      return true;
    }
    const decoded = jwtDecode(token);
    console.log(decoded.exp * 1000, decoded.exp * 1000 < Date.now());
    return decoded.exp * 1000 < Date.now(); // Check expiration
  };

  // Check if JWT exists and if it's valid (not expired)
  useEffect(() => {
    const token = Cookie.get("jwt"); // Get JWT from cookies
    console.log("from useeffect auerauth ::", token);
    if (token && !isTokenExpired(token)) {
      // const decoded = jwtDecode(token);
      setIsLoggedIn(true); // Assuming the user info is inside the token
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  // Login function (called when the user logs in)
  const login = async (userData, token) => {
    // Store the JWT in cookies with an expiration time of 1 day
    Cookie.set("jwt", token, { expires: 1, sameSite: "Lax" });
    if (Cookie.get("jwt")) {
      console.log("cookie jwt set");
    }
    console.log("login useauth", Cookie.get("jwt"), token);

    // Update the logged-in state to true
    setIsLoggedIn(true);
    console.log(token, userData);
    sessionStorage.setItem("cart", JSON.stringify(userData.cart));
    sessionStorage.setItem("likes", JSON.stringify(userData.likedBooks));
    sessionStorage.setItem("inRental", JSON.stringify(userData.inRental));
    sessionStorage.setItem("inOrder", JSON.stringify(userData.inOrder));
    console.log(sessionStorage.getItem("inOrder"));
    console.log(sessionStorage.getItem("inRental"));
    setUser(userData);
  };

  // Logout function (called when the user logs out)
  const logout = async () => {
    Cookie.remove("jwt"); // Remove JWT cookie
    sessionStorage.clear();
    setIsLoggedIn(false);
    setUser(null); // Reset user data
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, user, login, logout, isTokenExpired }}
    >
      {children} {/* Provide the authentication state to the rest of the app */}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  return useContext(AuthContext);
};
