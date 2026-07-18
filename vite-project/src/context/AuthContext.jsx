import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedUser")) || null
  );

  const signup = (name, email, password) => {
    const newUser = { name, email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    alert("Signup Successful!");
  };

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("loggedUser", JSON.stringify(storedUser));
      setUser(storedUser);
      alert("Login Successful");
    } else {
      alert("Invalid Email or Password");
    }
  };

  const logout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    alert("Logout Successful");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};