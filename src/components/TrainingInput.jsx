import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { judgeByCriteria } from "../utils/judgement.js";

export default function TrainingInput() {
  const { id } = useParams();
  const [header, setHeader] = useState(null);
  const [rows, setRows] = useState([]);

  const fetchTraining = async () => {
    const { data: training } = await supabase
      .from("trainings")
      .select("*, workers(name), skills(skill_name)")
      .eq("id", id)
      .single();
    setHeader(training);

    const { data: details } = await supabase
      .from("training_details")
      .select("*")
      .eq("training_id", id)
      .order("row_no", { ascending: true });
    setRows(details ?? []);
  };

  useEffect(() => {
    fetchTraining();
  }, [id]);

  const updateRow = (index, field, value) => {
    setRows((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleSave = async () => {
    const updates = rows.map((r) => {
      const auto = judgeByCriteria({ row: r, criteria: header });
      return { ...r, auto_judgement: auto };
    });
    const promises = updates.map((u) =>
      supabase.from("training_details").update(u).eq("id", u.id)
    );
    await Promise.all(promises);
    alert("保存しました");
  };

  if (!header) return <div>読み込み中...</div>;

  return (
    <div>
      <h1 className="text-lg font-bold mb-2">
        教育訓練記録入力：{header.skills?.skill_name} / {header.workers?.name}
      </h1>
      <div className="text-xs text-slate-500 mb-3">
        発行日: {new Date(header.issued_at).toLocaleString("ja-JP")}
      </div>

      <div className="overflow-x-auto mb-4">
        <table className="min-w-full text-sm border">
          <thead>
            <tr className="bg-slate-100">
              <th className="border p-1">No</th>
              <th className="border p-1">作業日</th>
              <th className="border p-1">ロットNo</th>
              <th className="border p-1">指定個数</th>
              <th className="border p-1">不良A</th>
              <th className="border p-1">不良B</th>
              <th className="border p-1">不良C</th>
              <th className="border p-1">その他</th>
              <th className="border p-1">Wチェック者</th>
              <th className="border p-1">自動判定</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={r.id}>
                <td className="border p-1 text-center">{r.row_no}</td>
                <td className="border p-1">
                  <input
                    type="date"
                    value={r.work_date ?? ""}
                    onChange={(e) => updateRow(idx, "work_date", e.target.value)}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    value={r.lot_no ?? ""}
                    onChange={(e) => updateRow(idx, "lot_no", e.target.value)}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.required_quantity ?? header.criteria_required_quantity ?? ""}
                    onChange={(e) =>
                      updateRow(idx, "required_quantity", parseInt(e.target.value || 0))
                    }
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.defect_a ?? ""}
                    onChange={(e) => updateRow(idx, "defect_a", parseInt(e.target.value || 0))}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.defect_b ?? ""}
                    onChange={(e) => updateRow(idx, "defect_b", parseInt(e.target.value || 0))}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.defect_c ?? ""}
                    onChange={(e) => updateRow(idx, "defect_c", parseInt(e.target.value || 0))}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={r.defect_other ?? ""}
                    onChange={(e) =>
                      updateRow(idx, "defect_other", parseInt(e.target.value || 0))
                    }
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1">
                  <input
                    value={r.w_checked_by ?? ""}
                    onChange={(e) => updateRow(idx, "w_checked_by", e.target.value)}
                    className="border w-full p-1 rounded"
                  />
                </td>
                <td className="border p-1 text-center">
                  {judgeByCriteria({ row: r, criteria: header })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-yellow-50 border p-3 rounded mb-3 text-sm">
        <div className="font-bold mb-1">このスキルの合格基準</div>
        <ul className="list-disc list-inside space-y-1">
          <li>指定個数：{header.criteria_required_quantity ?? "－"} 個</li>
          <li>不良A：{header.criteria_max_defect_a ?? "－"} 個まで</li>
          <li>不良B：{header.criteria_max_defect_b ?? "－"} 個まで</li>
          <li>不良C：{header.criteria_max_defect_c ?? "－"} 個まで</li>
          <li>その他：{header.criteria_max_defect_other ?? "－"} 個まで</li>
        </ul>
      </div>

      {header.criteria_notes && (
        <div className="bg-white border p-3 rounded mb-3 text-sm whitespace-pre-wrap">
          <div className="font-bold mb-1">注意・備考</div>
          {header.criteria_notes}
        </div>
      )}

      <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded">
        保存
      </button>
    </div>
  );
}
