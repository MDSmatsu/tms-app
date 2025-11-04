import React, { useState } from "react";
import TrainingForm from "../components/TrainingForm.jsx";
import TrainingList from "../components/TrainingList.jsx";
import TrainingSheetPrint from "../components/TrainingSheetPrint.jsx";
import { useSearchParams } from "react-router-dom";

export default function Trainings() {
  const [searchParams] = useSearchParams();
  const printId = searchParams.get("print");
  const [last, setLast] = useState(null);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">教育訓練記録表</h1>
      <TrainingForm onIssued={setLast} />
      <TrainingList />
      {printId && <TrainingSheetPrint trainingId={printId} />}
    </div>
  );
}
