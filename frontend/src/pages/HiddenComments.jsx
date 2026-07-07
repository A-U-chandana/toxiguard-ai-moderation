import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HiddenComments() {

  const navigate = useNavigate();

  const [comments, setComments] = useState([]);

  useEffect(() => {

    fetchComments();

  }, []);

  const fetchComments = async () => {

    const response = await axios.get(
      "http://127.0.0.1:5000/hidden-comments"
    );

    setComments(response.data);
  };

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          🚫 Hidden Comments
        </h1>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back
        </button>

      </div>

      {

        comments.map((comment) => (

          <div
            key={comment.id}
            className="card"
          >

            <h3>
              {comment.username}
            </h3>

            <p>
              {comment.comment_text}
            </p>

            <p>
              Toxicity:
              {" "}
              {comment.toxicity_score}%
            </p>

            <p>
              Category:
              {" "}
              {comment.category}
            </p>

          </div>

        ))

      }

    </div>
  );
}

export default HiddenComments;