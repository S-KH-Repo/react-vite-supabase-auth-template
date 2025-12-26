// import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/login";
// import Signup from "./auth/signup";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Navigate to="/auth/login" replace />} /> */}
      <Route path="/auth/login" element={<Login />} />
      {/* <Route path="/auth/signup" element={<Signup />} /> */}
    </Routes>
  );
}

export default App;
