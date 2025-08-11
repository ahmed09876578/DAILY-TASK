import React, { useEffect, useState } from "react";
import api from "../api";

export default function Home() {
  const [message, setMessage] = useState("Welcome to Daily Prism");

  useEffect(()=>{
    
    api.get("/").then(res=>{
      if (res.data && res.data.message) setMessage(res.data.message);
    }).catch(()=>{});
  },[]);

  return (
    <div className="page-hero">
      <div className="hero-card">
        <h1>Daily Activity</h1>
        <p>{message}</p>
        <div style={{marginTop:16}}>
          <a className="btn" href="/register">Get started</a>
        </div>
      </div>
    </div>
  );
}