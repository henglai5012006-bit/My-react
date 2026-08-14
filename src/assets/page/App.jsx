import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./Home.jsx";
import Admin from "./Admin.jsx";
import Login from "./Login.jsx";

import "./App.css";


const initialPosts = [

  {
    id: 1,
    title: "Getting started with VITE",
    description:
      'Vite (French word for "quick") is a modern frontend build tool.',
    date: "7/25/2026",
    author: "admin@gmail.com",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },

  {
    id: 2,
    title: "How to install VITE",
    description:
      "To install Vite using npm, run the command npm create vite@latest.",
    date: "7/25/2026",
    author: "admin@gmail.com",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
  },

  {
    id: 3,
    title: "Method 1: The Quick Right-Click Method",
    description:
      "If you need a single image link to use in an app, this method is quick.",
    date: "7/25/2026",
    author: "admin@gmail.com",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },

  {
    id: 4,
    title: "How to get a direct image URL from Unsplash",
    description:
      "You can open an image and copy its direct address for your project.",
    date: "7/25/2026",
    author: "admin@gmail.com",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },

];


function App() {

  const [posts, setPosts] =
    useState(initialPosts);


  // Check login status
  const [isLoggedIn, setIsLoggedIn] =
    useState(
      localStorage.getItem("isLoggedIn") === "true"
    );


  return (

    <Routes>

      {/* HOME */}
      <Route
        path="/"
        element={
          <Home
            posts={posts}
            isLoggedIn={isLoggedIn}
          />
        }
      />


      {/* LOGIN */}
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/admin" />
          ) : (
            <Login
              setIsLoggedIn={setIsLoggedIn}
            />
          )
        }
      />


      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          isLoggedIn ? (
            <Admin
              posts={posts}
              setPosts={setPosts}
              setIsLoggedIn={setIsLoggedIn}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

    </Routes>

  );
}

export default App;