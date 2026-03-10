import React from "react";
import { Link } from "react-router-dom";

function Employees() {
  return (
    <div>
      <h2>Employees List</h2>
      <ul>
        <li><Link to="/profile/1">Employee 1</Link></li>
        <li><Link to="/profile/2">Employee 2</Link></li>
      </ul>
    </div>
  );
}

export default Employees;