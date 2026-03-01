import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import { Route, Router, Routes,Navigate } from 'react-router-dom';

function Home() {

  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    axios.get(
      "http://localhost:3001/users/home",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    .then(res => setMessage(res.data.message))
    .catch(() => navigate("/login"));

  }, [token, navigate]);

  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        {message}
      </h2>
    </div>
  );
}

export default Home;
