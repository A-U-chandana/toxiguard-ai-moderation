import "../styles/admin.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

function Dashboard() {

  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/dashboard"
      );

      setData(response.data);

    } catch (error) {

      console.error(error);
    }
  };

  if (!data) {

    return (
      <div className="dashboard-container">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  const pieData = [
    {
      name: "Positive",
      value: data.sentiments.Positive || 0
    },
    {
      name: "Negative",
      value: data.sentiments.Negative || 0
    },
    {
      name: "Neutral",
      value: data.sentiments.Neutral || 0
    }
  ];

  const toxicityData = [
    {
      name: "Safe",
      value: data.tox_categories.Safe || 0
    },
    {
      name: "Mild",
      value: data.tox_categories.Mild || 0
    },
    {
      name: "Moderate",
      value: data.tox_categories.Moderate || 0
    },
    {
      name: "Severe",
      value: data.tox_categories.Severe || 0
    }
  ];

  const COLORS = [
    "#4CAF50",
    "#F44336",
    "#FFC107"
  ];

  return (

    <div className="dashboard-container">

      <div className="page-header">

        <h1 className="page-title">
          📊 Analytics Dashboard
        </h1>

        <button
          className="back-btn"
          onClick={() => navigate("/admin")}
        >
          ← Back to Home
        </button>

      </div>

      {/* Statistics Cards */}

      <div className="stats-grid">

        <div
          className="stat-card"
          onClick={() => navigate("/admin-posts")}
          style={{ cursor: "pointer" }}
        >
          <h2>{data.total_posts}</h2>
          <p>Total Posts</p>
        </div>

        <div
          className="stat-card"
          onClick={() => navigate("/admin-comments")}
          style={{ cursor: "pointer" }}
        >
          <h2>{data.total_comments}</h2>
          <p>Total Comments</p>
        </div>

        <div
          className="stat-card"
          onClick={() => navigate("/hidden-comments")}
          style={{ cursor: "pointer" }}
        >
          <h2>{data.hidden_comments}</h2>
          <p>Hidden Comments</p>
        </div>

        <div className="stat-card">
          <h2>{data.avg_toxicity}%</h2>
          <p>Average Toxicity</p>
        </div>

      </div>

      {/* Sentiment Chart */}

      <div className="chart-section">

        <h2>Sentiment Distribution</h2>

        <PieChart
          width={500}
          height={350}
        >

          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
            label
          >

            {pieData.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>

      </div>

      {/* Most Toxic Comment */}

      <div
        className="stat-card"
        style={{ marginTop: "20px" }}
      >

        <h2>🔥 Most Toxic Comment</h2>

        <p
          title={data.most_toxic_comment}
          style={{
            cursor: "pointer",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {data.most_toxic_comment}
        </p>

        <h3>
          Toxicity: {data.most_toxic_score}%
        </h3>

      </div>

      {/* Most Active User */}

      <div
        className="stat-card"
        style={{ marginTop: "20px" }}
      >

        <h2>👤 Most Active User</h2>

        <p
          title={
            data.recent_comments
              ? data.recent_comments.join("\n")
              : ""
          }
          style={{
            cursor: "pointer"
          }}
        >
          {data.most_active_user}
        </p>

        <h3>
          {data.most_active_count} Comments
        </h3>

      </div>

      {/* Toxicity Categories */}

      <div
        className="stat-card"
        style={{ marginTop: "20px" }}
      >

        <h2>📈 Toxicity Categories</h2>

        <BarChart
          width={700}
          height={300}
          data={toxicityData}
        >

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="value"
            fill="#8884d8"
          />

        </BarChart>

      </div>

    </div>
  );
}

export default Dashboard;