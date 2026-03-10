import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: "10px", backgroundColor: "#eee" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/employees">Employees</Link> |{" "}
      <Link to="/departments">Departments</Link> |{" "}
      <Link to="/profile/1">My Profile</Link>
    </div>
  );
}

export default Navbar;