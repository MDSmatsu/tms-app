import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Trainings from "./pages/Trainings.jsx";
import Skills from "./pages/Skills.jsx";
import Workers from "./pages/Workers.jsx";
import NotFound from "./pages/NotFound.jsx";
import TrainingInput from "./components/TrainingInput.jsx";

export default function RoutesDef() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/trainings" element={<Trainings />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/workers" element={<Workers />} />
      <Route path="/training/:id/input" element={<TrainingInput />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
