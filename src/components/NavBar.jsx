import React from "react";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  (isActive ? "bg-blue-100 text-blue-700 " : "text-slate-700 ") +
  "px-3 py-2 rounded-md text-sm font-medium";

export default function NavBar() {
  return (
    <nav className="bg-white border-b mb-4">
      <div className="max-w-6xl mx-auto flex items-center gap-3 py-3">
        <div className="font-bold text-lg px-2">教育訓練管理</div>
        <NavLink to="/" className={linkClass}>
          ダッシュボード
        </NavLink>
        <NavLink to="/trainings" className={linkClass}>
          記録表
        </NavLink>
        <NavLink to="/skills" className={linkClass}>
          スキル
        </NavLink>
        <NavLink to="/workers" className={linkClass}>
          作業者
        </NavLink>
      </div>
    </nav>
  );
}
