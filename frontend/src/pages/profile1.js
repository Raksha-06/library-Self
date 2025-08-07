<section className="profile-personalInfo">
  <h1>PROFILE</h1>
  <div class="profile-info">
    <div class="profile-item">
      <span>
        <sup>nd</sup>hi
      </span>
      {/* <span id="name">{user.name}</span> */}
    </div>
    <div class="profile-item">
      <strong>Profile Id</strong> <span id="name">{user.profileId}</span>
    </div>
    <div class="profile-item">
      <strong>Username</strong> <span id="username">{user.username}</span>
    </div>
    {/* <div class="profile-item">
            <strong>Date of Birth</strong> <span id="dob">{formattedDate}</span>
          </div> */}
    <div class="profile-item">
      <strong>Email</strong> <span id="email">{user.emailId}</span>
    </div>
    <div class="profile-item">
      <strong>Password Changed At</strong>{" "}
      {/* <span id="password-changed">{formattedDate}</span> */}
    </div>
  </div>
</section>;

// HomeDashboard.js
import React from "react";
import { useState } from "react";
import { useAuth } from "../assets/auth/userauth"; // Import useUser to access user data
import Layout from "../components/layout";
import "../assets/styles/profile.css";
const UserProfile = () => {
  const { user, logout, isLoggedIn } = useAuth(); // Access user data from context
  console.log(isLoggedIn, user);
  console.log("HI", user);
  // const Dob = new Date(user.dob);
  // const formattedDate = Dob.toLocaleDateString();
  const [updateuser, setUpdateUser] = useState(user); // State to manage the user profile data
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateUser((user) => ({ ...user, [name]: value }));
  };

  const toggleEditmode = () => {
    setIsEditing(!isEditing);
  };
  // <h2>afd</h2>;
  const handleSave = () => {
    setIsEditing(false);
    console.log("Profile saved:", user);
  };
  setIsEditing(false);
  const chkMode = (type, name, value) => {
    isEditing ? (
      <input type={type} name={name} value={value} onChange={handleChange} />
    ) : (
      // console.log("sapm")
      <span>{value}</span>
    );
  };
  return (
    <Layout>
      <section className="profile-container">
        <h1>Profile</h1>
        <div className="profile-content">
          <strong>Name</strong>
          {
            (console.log(user.name, "from proile pg"),
            chkMode("text", "name", user.name))
          }
        </div>
        <div className="prfile-navbox">
          <a>
            <i className="fas fa-shopping-cart"></i>Your Cart
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default UserProfile;
