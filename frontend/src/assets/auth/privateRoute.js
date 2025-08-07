import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./userauth"; // Import the useAuth hook
import Cookie from "js-cookie";

// ProtectedRoute component to check authentication before rendering the route
const PrivateRoute = ({ element, ...rest }) => {
  const { isLoggedIn, isTokenExpired, logout } = useAuth(); // Use the auth context to get login status and token expiry
  const [showModal, setShowModal] = useState(true); // Show the modal initially
  const [redirectToSignIn, setRedirectToSignIn] = useState(false); // State to control redirection

  const handleCloseModal = () => {
    setShowModal(false);
    setRedirectToSignIn(true);
  };

  useEffect(() => {
    const token = Cookie.get("jwt");
    console.log("private route....", token);
    if (token && isTokenExpired(token)) {
      logout(); // Log the user out if the token is expired
    }
  }, [isLoggedIn, isTokenExpired, logout]);

  // If not logged in or token is expired, show the modal and then navigate to /signIn
  if (!isLoggedIn || isTokenExpired(Cookie.get("jwt"))) {
    if (redirectToSignIn) {
      // Redirect to /signIn only after the OK button is clicked
      return <Navigate to="/signIn" />;
    }

    return (
      <>
        {showModal && (
          <div className="modal">
            <div className="modal-content">
              <p>Session expired or you're not logged in.</p>
              <button onClick={handleCloseModal}>OK</button>
            </div>
          </div>
        )}
      </>
    );
  }

  // If the user is logged in and the token is valid, return the protected component
  return <>{element}</>;
};

export default PrivateRoute;
