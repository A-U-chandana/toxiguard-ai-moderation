import ToxicUsers from "./pages/ToxicUsers";
import React from "react";
import HiddenComments from "./pages/HiddenComments";
import AdminPosts from "./pages/AdminPosts";
import AdminComments from "./pages/AdminComments";
import UserHome from "./pages/UserHome";
import SafestUsers from "./pages/SafestUsers";
import Profile from "./pages/Profile";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import AdminHome from "./pages/AdminHome.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyComments from "./pages/MyComments";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/admin" element={<AdminHome />} />
        
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/toxic-users" element={<ToxicUsers />}/>

        <Route
  path="/admin-comments"
  element={<AdminComments />}
/>
        <Route
  path="/user-home"
  element={<UserHome />}
/>

<Route
  path="/admin-posts"
  element={<AdminPosts />}
/>
<Route
  path="/hidden-comments"
  element={<HiddenComments />}
/>
      <Route
  path="/my-comments"
  element={<MyComments />}
/>
<Route
  path="/safest-users"
  element={<SafestUsers />}
/>
<Route
  path="/profile"
  element={<Profile />}
/></Routes>

    </BrowserRouter>
  );
}

export default App;
