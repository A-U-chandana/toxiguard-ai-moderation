import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyComments() {

  const navigate = useNavigate();

  const [comments, setComments] = useState([]);
  const [search, setSearch] = useState("");

  const username =
    localStorage.getItem("username");

  useEffect(() => {

    fetchComments();

  }, []);

  const fetchComments = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:5000/user-comments/${username}`
      );

      setComments(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          📝 My Comments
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

      {/* Search Box */}

      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search my comments..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {

        comments.length === 0 ? (

          <p>No comments found.</p>

        ) : (

          comments
            .filter((comment) =>
              comment.comment_text
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
            )
            .map((comment, index) => (

              <div
                key={index}
                className="card"
              >

                <h3>
                  📌 Post
                </h3>

                <p>
                  {comment.post_content}
                </p>

                <h3>
                  💬 My Comment
                </h3>

                <p>
                  {comment.comment_text}
                </p>

                <p>
                  <strong>
                    Category:
                  </strong>
                  {" "}
                  {comment.category}
                </p>

                <p>
                  <strong>
                    Toxicity:
                  </strong>
                  {" "}
                  {comment.toxicity_score}%
                </p>

                <p>
                  <strong>
                    Status:
                  </strong>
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

              </div>

            ))

        )

      }

    </div>
  );
}

export default MyComments;