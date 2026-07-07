
import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ToxicUsers() {

  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/toxic-users"
      );

      setUsers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          🚨 Toxic User Ranking
        </h1>

        <button
          className="back-btn"
          onClick={() => navigate("/admin")}
        >
          ← Back To Home
        </button>

      </div>

      {
        users.map((user, index) => (

          <div
            className="user-card"
            key={index}
          >

            <h2>
              🏆 Rank #{index + 1}
            </h2>

            <p>
              <strong>Username:</strong>
              {" "}
              {user.username}
            </p>

            <p>
              <strong>Average Toxicity:</strong>
              {" "}
              {user.avg_toxicity}%
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default ToxicUsers;