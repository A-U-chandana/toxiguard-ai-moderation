import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/login",
        {
          email,
          password
        }
      );

      if (response.data.success) {

        // Save role in local storage
        localStorage.setItem(
          "role",
          response.data.role
        );
        localStorage.setItem(
          "username",
           response.data.username
        );

        // Redirect based on role
        if (
          response.data.role === "admin"
        ) {

          navigate("/admin");

        } else {

          navigate("/user-home");
        }

      } else {

        alert(
          "Invalid Email or Password"
        );
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");
    }
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <div className="logo-box">
          🛡️
        </div>

        <h1>Welcome Back</h1>

        <p>
          Sign in to access ToxiGuard
        </p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
        >
          Sign In
        </button>

      </div>

    </div>
  );
}

export default Login;