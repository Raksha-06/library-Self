import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import SignIn from "./pages/signIn";
import SignUp from "./pages/signUp";
import UserDashBoard from "./pages/userdb";
import ViewAllBooks from "./pages/viewAllBooks";
import UserProfile from "./pages/profile";
import { AuthProvider } from "./assets/auth/userauth";
import PrivateRoute from "./assets/auth/privateRoute";
import SearchMore from "./pages/searchMore";
import Likes from "./pages/likedBook";
import Rentals from "./pages/rentals";
import Orders from "./pages/orders";
import Cart from "./pages/cartBook";
import BookDescription from "./components/bookDescription";
import Payment from "./components/payment";
import PaymentSuccess from "./pages/paymentSucess";
import BookPdf from "./pages/pdfBook";
function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/user/signUp" element={<SignUp />} />
          <Route path="/user/HomeDashBoard" element={<UserDashBoard />} />
          <Route
            path="/user/SearchMore"
            element={<PrivateRoute element={<SearchMore />} />}
          />
          <Route
            path="/user/view-all/:listName"
            element={<PrivateRoute element={<ViewAllBooks />} />}
          />
          <Route
            path="/user/profile"
            element={<PrivateRoute element={<UserProfile />} />}
          />
          <Route
            path="/user/likes"
            element={<PrivateRoute element={<Likes />} />}
          />
          <Route
            path="/user/rentals"
            element={<PrivateRoute element={<Rentals/>} />}
          />
          <Route
            path="/user/myOrders"
            element={<PrivateRoute element={<Orders/>} />}
          />
          <Route
            path="/user/cart"
            element={<PrivateRoute element={<Cart />} />}
          />
          {/* <Route
            path="/user/cart"
            element={
              <Elements stripe={stripePromise}>
                <PrivateRoute element={<Cart />} />
              </Elements>
            }
          /> */}
          <Route
            path="/book/:isbn"
            element={<PrivateRoute element={<BookDescription />} />}
          />
          <Route
            path="/user/book/bookpdf"
            element={<PrivateRoute element={<BookPdf />} />}
          />
          <Route
            path="/user/cart/payment"
            element={
              // <Elements stripe={stripePromise}>
              <PrivateRoute element={<Payment />} />
            }
          />
          <Route
            path="/user/payment-success"
            element={<PrivateRoute element={<PaymentSuccess />} />}
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
