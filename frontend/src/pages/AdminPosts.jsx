import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminPosts() {

  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetchPosts();

  }, []);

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

  return (

    <div className="page-container">

      <div className="page-header">

        <h1 className="page-title">
          📝 All Posts
        </h1>

        <input
  className="search-box"
  type="text"
  placeholder="🔍 Search posts..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back
        </button>

      </div>

      {

       posts
.filter((post) =>
  post.content
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||
  post.username
    .toLowerCase()
    .includes(
      search.toLowerCase()
    )
)
.map((post) => (

          <div
            key={post.id}
            className="card"
          >

            <h3>{post.username}</h3>

            <p>{post.content}</p>

          </div>

        ))

      }

    </div>
  );
}

export default AdminPosts;