export function judgeByCriteria({ row, criteria }) {
  const a = row.defect_a ?? 0;
  const b = row.defect_b ?? 0;
  const c = row.defect_c ?? 0;
  const o = row.defect_other ?? 0;

  const la = criteria.criteria_max_defect_a;
  const lb = criteria.criteria_max_defect_b;
  const lc = criteria.criteria_max_defect_c;
  const lo = criteria.criteria_max_defect_other;

  if (
    la === null ||
    lb === null ||
    lc === null ||
    lo === null ||
    la === undefined
  ) {
    return "";
  }

  if (a <= la && b <= lb && c <= lc && o <= lo) {
    return "合";
  }
  return "否";
}
