
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminHome() {

  const username = localStorage.getItem("username");

  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [posts, setPosts] = useState([]);

  // Logout
  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  // Fetch Posts
  const fetchPosts = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/posts"
      );

      setPosts(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  // Create Post
  const createPost = async () => {

    if (!content.trim()) {

      setError("Post content is required");
      setSuccess("");
      return;
    }

    setError("");

    try {

      await axios.post(
        "http://127.0.0.1:5000/create-post",
        {
          username: username,
          content: content
        }
      );

      setSuccess("Post created successfully");

      setContent("");

      fetchPosts();

    } catch (error) {

      console.error(error);

      setError("Error creating post");
    }
  };

  useEffect(() => {

    fetchPosts();

  }, []);

  return (

    <div className="admin-container">

      {/* Navbar */}
      <nav className="navbar">

        <h2>🛡️ Welcome, {username}</h2>

        <div>

          <button
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/toxic-users")}
            style={{ marginLeft: "10px" }}
          >
            Toxic Users

            <button
  onClick={() =>
    navigate("/safest-users")
  }
  style={{ marginLeft: "10px" }}
>
  Safest Users
</button>
          </button>

          <button
            onClick={() => navigate("/admin-comments")}
            style={{ marginLeft: "10px" }}
          >
            Moderate Comments
          </button>

          <button
            onClick={logout}
            style={{
              marginLeft: "10px",
              backgroundColor: "crimson",
              color: "white"
            }}
          >
            Logout
          </button>

        </div>

      </nav>

      {/* Main Content */}
      <div className="admin-content">

        {/* Posts Section */}
        <div className="posts-section">

          <div className="create-post-box">

            <h3>Create New Post</h3>

            <textarea
              rows="4"
              placeholder="Write something..."
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
            />

            {error && (

              <p
                style={{
                  color: "red",
                  marginTop: "5px"
                }}
              >
                {error}
              </p>

            )}

            {success && (

              <p
                style={{
                  color: "green",
                  marginTop: "5px"
                }}
              >
                {success}
              </p>

            )}

            <button onClick={createPost}>
              Create Post
            </button>

          </div>

          <h2>Recent Posts</h2>

          {
            posts.length === 0 ? (

              <p>No posts available.</p>

            ) : (

              posts.map((post) => (

                <div
                  className="post-card"
                  key={post.id}
                >

                  <h3>{post.username}</h3>

                  <p>{post.content}</p>

                </div>

              ))

            )
          }

        </div>

        {/* Categories */}
        <div className="categories-section">

          <h2>AI Moderation Levels</h2>

<ul>
  <li>✅ Safe (0 - 25%)</li>
  <li>🟡 Mild (26 - 50%)</li>
  <li>🟠 Moderate (51 - 75%)</li>
  <li>🔴 Severe (76 - 100%)</li>
</ul>

        </div>

      </div>

    </div>
  );
}

export default AdminHome;