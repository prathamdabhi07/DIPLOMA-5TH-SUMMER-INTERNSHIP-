import { useState } from "react";
import Login from "./Login";
import Registration from "./Registration";

export default function App() {
  const [page, setPage] = useState("login");

  return (
    <div className="container">
      <div className="switch">
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("register")}>Register</button>
      </div>
      {page === "login" ? <Login /> : <Registration />}
    </div>
  );
}