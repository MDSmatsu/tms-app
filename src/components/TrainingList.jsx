import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";

export default function TrainingList() {
  const [list, setList] = useState([]);

  const fetchData = async () => {
    const { data } = await supabase
      .from("trainings")
      .select("id, issued_at, status, workers(name), skills(skill_name)")
      .order("issued_at", { ascending: false });
    setList(data ?? []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">発行済み記録表</h2>
      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-slate-100">
            <th className="border p-1">発行日</th>
            <th className="border p-1">作業者</th>
            <th className="border p-1">スキル</th>
            <th className="border p-1">状態</th>
            <th className="border p-1">入力</th>
            <th className="border p-1">印刷</th>
          </tr>
        </thead>
        <tbody>
          {list.map((row) => (
            <tr key={row.id}>
              <td className="border p-1">{new Date(row.issued_at).toLocaleString("ja-JP")}</td>
              <td className="border p-1">{row.workers?.name}</td>
              <td className="border p-1">{row.skills?.skill_name}</td>
              <td className="border p-1">{row.status}</td>
              <td className="border p-1">
                <Link className="text-blue-600 underline" to={`/training/${row.id}/input`}>
                  入力
                </Link>
              </td>
              <td className="border p-1">
                <Link className="text-blue-600 underline" to={`/trainings?print=${row.id}`}>
                  印刷
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
