
import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminComments() {

  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {

    fetchComments();

  }, []);

  const fetchComments = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/comments"
      );

      setComments(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const hideComment = async (id) => {

    try {

      await axios.put(
        `http://127.0.0.1:5000/hide-comment/${id}`
      );

      setMessage("✅ Comment hidden successfully");

      fetchComments();

    } catch (error) {

      console.log(error);
    }
  };

  const deleteComment = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:5000/delete-comment/${id}`
      );

      setMessage("✅ Comment deleted successfully");

      fetchComments();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          🛡 Comment Moderation
        </h1>

        <input
  className="search-box"
  type="text"
  placeholder="🔍 Search comments..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>

        {message && (

  <p
    style={{
      color: "green",
      fontWeight: "bold",
      marginTop: "10px"
    }}
  >
    {message}
  </p>

)}

        <button
          className="back-btn"
          onClick={() => navigate("/admin")}
        >
          ← Back To Home
        </button>

      </div>

      {
        comments
.filter((comment) =>
  comment.comment_text
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )
)
.map((comment) => (

          <div
            className="card"
            key={comment.id}
          >

            <p>
              <strong>Comment:</strong>
              {" "}
              {comment.comment_text}
            </p>

            <p>
              <strong>Sentiment:</strong>
              {" "}
              {comment.sentiment}
            </p>

            <p>
              <strong>Toxicity:</strong>
              {" "}
              {comment.toxicity_score}%
            </p>

            <p>
              <strong>Category:</strong>
              {" "}
              {comment.category}
            </p>

            <p>
              <strong>Status:</strong>
              {" "}
              <span
                className={
                  comment.status === "Hidden"
                    ? "status-hidden"
                    : "status-visible"
                }
              >
                {comment.status}
              </span>
            </p>

            <button
              className="hide-btn"
              onClick={() =>
                hideComment(comment.id)
              }
            >
              Hide
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteComment(comment.id)
              }
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}

export default AdminComments;