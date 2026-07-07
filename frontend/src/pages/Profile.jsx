import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  const [profile, setProfile] =
    useState(null);

  const username =
    localStorage.getItem("username");

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    const response =
      await axios.get(
        `http://127.0.0.1:5000/profile/${username}`
      );

    setProfile(response.data);
  };

  if (!profile) {

    return <h2>Loading...</h2>;
  }

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          👤 My Profile
        </h1>

        <button
          className="back-btn"
          onClick={() =>
            navigate("/user-home")
          }
        >
          ← Back
        </button>

      </div>

      <div className="card">

        <h2>{profile.username}</h2>

        <p>Email: {profile.email}</p>

        <p>
          Total Comments:
          {" "}
          {profile.total_comments}
        </p>

        <p>
          Visible Comments:
          {" "}
          {profile.visible_comments}
        </p>

        <p>
          Hidden Comments:
          {" "}
          {profile.hidden_comments}
        </p>

        <p>
          Average Toxicity:
          {" "}
          {profile.avg_toxicity}%
        </p>

      </div>

    </div>
  );
}

export default Profile;