import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async () => {

    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim()
    ) {

      setError("All fields are required");
      setSuccess("");
      return;
    }

    try {

      await axios.post(
        "http://127.0.0.1:5000/signup",
        {
          username,
          email,
          password
        }
      );

      setSuccess(
        "Account created successfully"
      );

      setError("");

      setTimeout(() => {

        navigate("/login");

      }, 1500);

    } catch (error) {

      console.log(error);

      setError("Signup failed");
    }
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <div className="logo-box">
          🛡️
        </div>

        <h1>Create Account</h1>

        <p>
          Join ToxiGuard today
        </p>

        <label>Username</label>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (

          <p
            style={{
              color: "red"
            }}
          >
            {error}
          </p>

        )}

        {success && (

          <p
            style={{
              color: "green"
            }}
          >
            {success}
          </p>

        )}

        <button
          onClick={handleSignup}
        >
          Sign Up
        </button>

      </div>

    </div>
  );
}

export default Signup;