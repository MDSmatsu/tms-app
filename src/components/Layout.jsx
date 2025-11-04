import React from "react";
import NavBar from "./NavBar.jsx";

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="p-4 max-w-6xl mx-auto">{children}</main>
    </div>
  );
}
