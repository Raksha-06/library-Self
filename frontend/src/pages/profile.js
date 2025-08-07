import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/styles/profile.css";
import Layout from "../components/layout";

const UserProfile = () => {
  const [profileData, setProfileData] = useState(null);
  const [originalProfileData, setOriginalProfileData] = useState(null); // Store the original data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  useEffect(() => {
    console.log("from profile");
    axios
      .get("http://localhost:5000/api/libraryself/user/profile", {
        withCredentials: true,
      })
      .then((response) => {
        setProfileData(response.data.data);
        setOriginalProfileData(response.data.data); // Store the original data
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prevProfileData) => ({
      ...prevProfileData,
      [name]: value,
    }));
  };

  const handleUpdateClick = () => {
    setIsEditing(true); // Enable editing mode
  };

  const handleSaveClick = () => {
    axios
      .put(
        "http://localhost:5000/api/libraryself/user/profileUpdate",
        profileData,
        {
          withCredentials: true,
        }
      )
      .then((response) => {
        if (response.status === 200) {
          console.log("Profile updated successfully!");
          alert("Profile updated successfully!");
          setProfileData(response.data.data); // Update profile data from server response
          setOriginalProfileData(response.data.data); // Update original data with the new values
          setIsEditing(false);
        }
      })
      .catch((err) => {
        console.log(err.response);
        // If update fails, revert to the original profile data
        if (err.response) {
          const errorMessage = err.response.data.message;

          if (err.response.status === 400) {
            console.error("Validation Error:", errorMessage);
            alert(`Error: ${errorMessage}`);
          } else if (err.response.status === 404) {
            console.error("Profile Not Found:", errorMessage);
            alert(`Error: ${errorMessage}`);
          } else {
            console.error("Error:", errorMessage);
            alert(`Error: ${errorMessage}`);
          }
        } else {
          console.error("Network Error:", err.message);
          alert("Network error. Please try again later.");
        }
        // Revert to the original data in case of failure
        setProfileData(originalProfileData);
        setIsEditing(false);
      });
  };

  // Show loading or error message
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <Layout>
      <section className="profile-content">
        <h1>Your Profile</h1>
        <div className="profile-content-unchangable">
          <div className="profile-content">
            <p>User Name</p>
            <p className="profile-contontent-value">{profileData.username}</p>
          </div>
          <div className="profile-content">
            <p>Profile Id</p>
            <p className="profile-contontent-value">{profileData.profileId}</p>
          </div>
        </div>
        <div className="profile-content-changable">
          <div className="profile-content">
            <p>Full name</p>
            <input
              className="input"
              type="text"
              name="name"
              value={profileData.name || ""}
              disabled={!isEditing}
              onChange={handleInputChange}
            />
          </div>
          <div className="profile-content">
            <p>Email id</p>
            <input
              className="input"
              type="text"
              name="emailId"
              value={profileData.emailId || ""}
              disabled={!isEditing}
              onChange={handleInputChange}
            />
          </div>
          <button className="profile-Button" onClick={handleUpdateClick}>
            Update profile
          </button>
          {isEditing && (
            <button className="Save" onClick={handleSaveClick}>
              Save
            </button>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default UserProfile;

{
  /* <Layout>
<section className="profile-content">
  <h1 className="">Your Profile</h1>
  <div className="profile-content-unchangable">
    <div className="profile-content">
      <p>Username</p>
      <p className="profile-contontent-value">{profileData.username}</p>
    </div>
    <div className="profile-content">
      <p>Profile Id</p>
      <p className="profile-contontent-value">{profileData.profileId}</p>
    </div>
  </div>
  <div className="profile-content-changable">
    <div className="profile-content">
      <p>Full name</p>
      <input
        className="input"
        type="text"
        name="name"
        value={profileData.name || ""}
        disabled={!isEditing}
        onChange={handleInputChange} // Update name when changed
      />
    </div>
    <div className="profile-content">
      <p>Email id</p>
      <input
        className="input"
        type="text"
        name="emailId"
        value={profileData.emailId || ""}
        disabled={!isEditing}
        onChange={handleInputChange} // Update name when changed
      />
    </div>
    <button className="profile-Button" onClick={handleUpdateClick}>
      Update profile
    </button>
    {isEditing && (
      <button className="Save" onClick={handleSaveClick}>
        Save
      </button>
    )}
  </div>
</section>
</Layout> */
}
