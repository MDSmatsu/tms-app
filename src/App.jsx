import React from "react";
import { BrowserRouter } from "react-router-dom";
import RoutesDef from "./routes.jsx";
import Layout from "./components/Layout.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <RoutesDef />
      </Layout>
    </BrowserRouter>
  );
}
