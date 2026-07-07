import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserHome() {

  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [message, setMessage] = useState("");

  const username =
    localStorage.getItem("username") || "User";

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  const fetchPosts = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/posts"
      );

      setPosts(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchPosts();

  }, []);

  const addComment = async (postId) => {

    if (
      !commentText[postId] ||
      !commentText[postId].trim()
    ) {

      setMessage(
        "❌ Comment cannot be empty"
      );

      setTimeout(() => {

        setMessage("");

      }, 5000);

      return;
    }

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/add-comment",
        {
          post_id: postId,
          username: username,
          comment_text:
            commentText[postId]
        }
      );

      setMessage(
        `✅ Sentiment: ${response.data.sentiment} | Toxicity: ${response.data.toxicity_score}% | Category: ${response.data.category} | Status: ${response.data.status}`
      );

      setTimeout(() => {

        setMessage("");

      }, 5000);

      setCommentText({
        ...commentText,
        [postId]: ""
      });

    } catch (error) {

      console.log(error);

      setMessage(
        "❌ Error adding comment"
      );

      setTimeout(() => {

        setMessage("");

      }, 5000);
    }
  };

  return (

    <div className="user-home-container">

      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
          flexWrap: "wrap"
        }}
      >

        <h1
          style={{
            margin: 0
          }}
        >
          👋 Welcome, {username}
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "10px"
          }}
        >

          <button
            className="back-btn"
            onClick={() =>
              navigate("/my-comments")
            }
          >
            My Comments
          </button>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/profile")
            }
          >
            Profile
          </button>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* Message */}

      {message && (

        <p className="success-msg">
          {message}
        </p>

      )}

      <h2>Posts Feed</h2>

      {

        posts.length === 0 ? (

          <p>No posts available.</p>

        ) : (

          posts.map((post) => (

            <div
              key={post.id}
              className="post-box"
            >

              <h3 className="post-user">
                {post.username}
              </h3>

              <p className="post-content">
                {post.content}
              </p>

              <textarea
                rows="3"
                className="comment-box"
                placeholder="Write a comment..."
                value={
                  commentText[post.id] || ""
                }
                onChange={(e) =>
                  setCommentText({
                    ...commentText,
                    [post.id]:
                      e.target.value
                  })
                }
              />

              <button
                className="comment-btn"
                onClick={() =>
                  addComment(post.id)
                }
              >
                Add Comment
              </button>

            </div>

          ))

        )

      }

    </div>
  );
}

export default UserHome;