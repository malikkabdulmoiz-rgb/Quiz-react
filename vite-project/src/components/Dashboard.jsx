import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Welcome {user?.name}</h3>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;