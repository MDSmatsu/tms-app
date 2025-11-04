import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function TrainingSheetPrint({ trainingId }) {
  const [header, setHeader] = useState(null);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const { data: h } = await supabase
        .from("trainings")
        .select("*, workers(name), skills(skill_name)")
        .eq("id", trainingId)
        .single();
      setHeader(h);

      const { data: r } = await supabase
        .from("training_details")
        .select("*")
        .eq("training_id", trainingId)
        .order("row_no", { ascending: true });
      setRows(r ?? []);
    })();
  }, [trainingId]);

  if (!header) return null;

  return (
    <div className="mt-6 border bg-white p-6 print:p-0 print:border-0">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-bold">教育訓練記録表</h2>
          <div className="text-sm">
            スキル：{header.skills?.skill_name}
            <br />
            作業者：{header.workers?.name}
            <br />
            発行日：{new Date(header.issued_at).toLocaleDateString("ja-JP")}
          </div>
        </div>
        <div className="text-xs text-slate-400">QR: {header.qr_token}</div>
      </div>

      <table className="w-full text-xs border mb-4">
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
            <th className="border p-1">Wチェック</th>
            <th className="border p-1">判定</th>
            <th className="border p-1">Wチェック者</th>
            <th className="border p-1">備考</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="border p-1 text-center">{r.row_no}</td>
              <td className="border p-1">{r.work_date ?? ""}</td>
              <td className="border p-1">{r.lot_no ?? ""}</td>
              <td className="border p-1 text-right">
                {r.required_quantity ?? header.criteria_required_quantity ?? ""}
              </td>
              <td className="border p-1 text-right">{r.defect_a ?? ""}</td>
              <td className="border p-1 text-right">{r.defect_b ?? ""}</td>
              <td className="border p-1 text-right">{r.defect_c ?? ""}</td>
              <td className="border p-1 text-right">{r.defect_other ?? ""}</td>
              <td className="border p-1 text-center">
                {r.w_check_required ? "要" : ""}
              </td>
              <td className="border p-1 text-center">{r.auto_judgement ?? ""}</td>
              <td className="border p-1">{r.w_checked_by ?? ""}</td>
              <td className="border p-1">{r.comment ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-xs mb-3 border p-2 rounded bg-slate-50">
        <div className="font-bold mb-1">このスキルの合格基準</div>
        <div>指定個数：{header.criteria_required_quantity ?? "－"} 個</div>
        <div>不良A：{header.criteria_max_defect_a ?? "－"} 個まで</div>
        <div>不良B：{header.criteria_max_defect_b ?? "－"} 個まで</div>
        <div>不良C：{header.criteria_max_defect_c ?? "－"} 個まで</div>
        <div>その他：{header.criteria_max_defect_other ?? "－"} 個まで</div>
      </div>

      {header.criteria_notes && (
        <div className="text-xs border p-2 rounded whitespace-pre-wrap min-h-[120px]">
          <div className="font-bold mb-1">注意・備考</div>
          {header.criteria_notes}
        </div>
      )}
    </div>
  );
}
