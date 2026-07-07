import "../styles/admin.css";
import React, {
  useEffect,
  useState
} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SafestUsers() {

  const navigate = useNavigate();

  const [users, setUsers] =
    useState([]);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const response =
        await axios.get(
          "http://127.0.0.1:5000/safest-users"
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
          🏆 Safest Users
        </h1>

        <button
          className="back-btn"
          onClick={() =>
            navigate("/admin")
          }
        >
          ← Back
        </button>

      </div>

      {

        users.map((user, index) => (

          <div
            key={index}
            className="user-card"
            style={{
              borderLeft:
                "6px solid green"
            }}
          >

            <h2>
              #{index + 1}
              {" "}
              {user.username}
            </h2>

            <h3>
              Average Toxicity:
              {" "}
              {user.avg_toxicity}%
            </h3>

          </div>

        ))

      }

    </div>
  );
}

export default SafestUsers;