import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function SkillForm() {
  const [skills, setSkills] = useState([]);
  const [skillName, setSkillName] = useState("");
  const [skillCode, setSkillCode] = useState("");
  const [requiredQty, setRequiredQty] = useState(100);
  const [maxA, setMaxA] = useState(0);
  const [maxB, setMaxB] = useState(2);
  const [maxC, setMaxC] = useState(5);
  const [maxO, setMaxO] = useState(3);
  const [notes, setNotes] = useState("1.\n2.\n3.\n4.\n5.\n6.\n7.\n8.");

  const fetchSkills = async () => {
    const { data } = await supabase.from("skills").select("id, skill_code, skill_name");
    setSkills(data ?? []);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleSave = async () => {
    const { data: skill, error: skillErr } = await supabase
      .from("skills")
      .insert([{ skill_code: skillCode, skill_name: skillName }])
      .select()
      .single();

    if (skillErr) {
      alert(skillErr.message);
      return;
    }

    const { error: criteriaErr } = await supabase.from("skill_criteria").insert([{
      skill_id: skill.id,
      required_quantity: requiredQty,
      max_defect_a: maxA,
      max_defect_b: maxB,
      max_defect_c: maxC,
      max_defect_other: maxO,
      notes
    }]);

    if (criteriaErr) {
      alert(criteriaErr.message);
      return;
    }

    fetchSkills();
    setSkillName("");
    setSkillCode("");
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-3">新規スキル登録</h2>
        <label className="block mb-2 text-sm">
          スキルコード
          <input value={skillCode} onChange={(e) => setSkillCode(e.target.value)} className="border w-full p-2 rounded" />
        </label>
        <label className="block mb-2 text-sm">
          スキル名
          <input value={skillName} onChange={(e) => setSkillName(e.target.value)} className="border w-full p-2 rounded" />
        </label>
        <div className="grid grid-cols-2 gap-2 my-3">
          <label className="text-sm">
            指定個数
            <input type="number" value={requiredQty} onChange={(e) => setRequiredQty(parseInt(e.target.value || 0))} className="border w-full p-1 rounded" />
          </label>
          <label className="text-sm">
            不良A許容
            <input type="number" value={maxA} onChange={(e) => setMaxA(parseInt(e.target.value || 0))} className="border w-full p-1 rounded" />
          </label>
          <label className="text-sm">
            不良B許容
            <input type="number" value={maxB} onChange={(e) => setMaxB(parseInt(e.target.value || 0))} className="border w-full p-1 rounded" />
          </label>
          <label className="text-sm">
            不良C許容
            <input type="number" value={maxC} onChange={(e) => setMaxC(parseInt(e.target.value || 0))} className="border w-full p-1 rounded" />
          </label>
          <label className="text-sm">
            その他許容
            <input type="number" value={maxO} onChange={(e) => setMaxO(parseInt(e.target.value || 0))} className="border w-full p-1 rounded" />
          </label>
        </div>
        <label className="block mb-2 text-sm">
          備考（8行まで想定）
          <textarea rows={8} value={notes} onChange={(e) => setNotes(e.target.value)} className="border w-full p-2 rounded font-mono text-xs" />
        </label>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded mt-3">
          保存
        </button>
      </div>
      <div className="bg-white p-4 rounded shadow max-h-[480px] overflow-y-auto">
        <h2 className="font-bold mb-3">登録済みスキル</h2>
        <ul className="space-y-2">
          {skills.map((sk) => (
            <li key={sk.id} className="border rounded p-2">
              <div className="font-medium">{sk.skill_name}</div>
              <div className="text-xs text-slate-500">{sk.skill_code}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
