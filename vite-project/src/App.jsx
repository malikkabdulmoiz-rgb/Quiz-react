import React, { useContext } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Quiz from "./Quiz";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Quiz />
    </div>
 );

const Main = () => {
  const { user } = useContext(AuthContext);

  return (
    <>
      {user ? (
        <Dashboard />
      ) : (
        <>
          <Signup />
          <hr />
          <Login />
        </>
      )}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Main />
    </AuthProvider>
  );
}

}

export default App;
