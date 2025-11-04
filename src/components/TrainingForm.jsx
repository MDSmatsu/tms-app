import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { v4 as uuidv4 } from "uuid";

export default function TrainingForm({ onIssued }) {
  const [workers, setWorkers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [workerId, setWorkerId] = useState("");
  const [skillId, setSkillId] = useState("");
  const [issuedBy, setIssuedBy] = useState("admin");

  useEffect(() => {
    (async () => {
      const { data: w } = await supabase.from("workers").select("*");
      setWorkers(w ?? []);
      const { data: s } = await supabase.from("skills").select("id, skill_name");
      setSkills(s ?? []);
    })();
  }, []);

  const handleIssue = async () => {
    if (!workerId || !skillId) {
      alert("作業者とスキルを選択してください");
      return;
    }

    const { data: criteria } = await supabase
      .from("skill_criteria")
      .select("*")
      .eq("skill_id", skillId)
      .order("effective_from", { ascending: false })
      .limit(1)
      .single();

    const qrToken = uuidv4();

    const { data: training, error } = await supabase
      .from("trainings")
      .insert([{
        worker_id: workerId,
        skill_id: skillId,
        issued_by: issuedBy,
        qr_token: qrToken,
        criteria_required_quantity: criteria?.required_quantity ?? null,
        criteria_max_defect_a: criteria?.max_defect_a ?? null,
        criteria_max_defect_b: criteria?.max_defect_b ?? null,
        criteria_max_defect_c: criteria?.max_defect_c ?? null,
        criteria_max_defect_other: criteria?.max_defect_other ?? null,
        criteria_notes: criteria?.notes ?? "",
      }])
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    const rows = Array.from({ length: 6 }, (_, i) => ({
      training_id: training.id,
      row_no: i + 1,
      required_quantity: criteria?.required_quantity ?? null,
      w_check_required: criteria?.need_w_check ?? false,
    }));

    const { error: detailErr } = await supabase.from("training_details").insert(rows);
    if (detailErr) {
      alert(detailErr.message);
      return;
    }

    onIssued?.(training);
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="font-bold mb-3">教育訓練記録表の発行</h2>
      <div className="grid md:grid-cols-3 gap-3">
        <label className="text-sm">
          作業者
          <select value={workerId} onChange={(e) => setWorkerId(e.target.value)} className="border w-full p-2 rounded">
            <option value="">選択してください</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.worker_code})
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          スキル
          <select value={skillId} onChange={(e) => setSkillId(e.target.value)} className="border w-full p-2 rounded">
            <option value="">選択してください</option>
            {skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.skill_name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          指導者
          <input value={issuedBy} onChange={(e) => setIssuedBy(e.target.value)} className="border w-full p-2 rounded" />
        </label>
      </div>
      <button onClick={handleIssue} className="bg-green-600 text-white px-4 py-2 rounded mt-4">
        発行
      </button>
    </div>
  );
}
