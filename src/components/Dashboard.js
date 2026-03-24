import React, { useState } from "react";
import LocalUsers from "./LocalUsers";
import ApiUsers from "./ApiUsers";
import Posts from "./Posts";

function Dashboard() {
  const [page, setPage] = useState("");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Dashboard</h1>

      <button onClick={() => setPage("local")}>Local Users</button>
      <button onClick={() => setPage("api")}>Users API</button>
      <button onClick={() => setPage("posts")}>Fake API Posts</button>

      <hr />

      {page === "local" && <LocalUsers />}
      {page === "api" && <ApiUsers />}
      {page === "posts" && <Posts />}
    </div>
  );
}

export default Dashboard;