// Browser port of teson.decode_json (https://pypi.org/project/teson/), kept
// behaviour-compatible so the demo shows what the published library returns.
// Known gap: JSON.parse turns 1.0 into 1, Python keeps 1.0.

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isRecordList = (v) => Array.isArray(v) && isObject(v[0]);

// Python's str() for values that JSON can hold
const pyRepr = (v) => {
  if (typeof v === "string") return `'${v}'`;
  if (Array.isArray(v)) return `[${v.map(pyRepr).join(", ")}]`;
  if (isObject(v))
    return `{${Object.entries(v)
      .map(([k, x]) => `${pyRepr(k)}: ${pyRepr(x)}`)
      .join(", ")}}`;
  return pyStr(v);
};
const pyStr = (v) => {
  if (v === null) return "None";
  if (typeof v === "boolean") return v ? "True" : "False";
  return typeof v === "object" ? pyRepr(v) : String(v);
};
const joinList = (list) => list.map(pyStr).join("|");

const csvCell = (v) => {
  const text = v === null || v === undefined ? "" : pyStr(v);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

function flatten(record, parent, out) {
  const row = { ...parent };
  const nested = [];
  for (const [key, value] of Object.entries(record)) {
    if (isObject(value)) nested.push([key, value]);
    else if (isRecordList(value)) {
      value.forEach((item) => flatten(item, row, out));
      return;
    } else row[key] = Array.isArray(value) ? joinList(value) : value;
  }
  for (const [key, object] of nested)
    for (const [k, v] of Object.entries(object))
      row[`${key}_${k}`] = Array.isArray(v) ? joinList(v) : v;
  out.push(row);
}

export function decodeJson(text) {
  const parsed = JSON.parse(text);
  const data = isObject(parsed) ? [parsed] : parsed;
  if (!Array.isArray(data) || !data.length || !data.every(isObject))
    throw new Error("Input must be a JSON object or a list of objects");

  const nested = data.some((r) =>
    Object.values(r).some(
      (v) => isObject(v) || (Array.isArray(v) && (!v.length || isObject(v[0])))
    )
  );
  let rows = data;
  if (nested) {
    rows = [];
    data.forEach((r) => flatten(r, {}, rows));
  }

  const fields = [...new Set(rows.flatMap(Object.keys))].sort();
  // Like Python's csv module, a lone empty cell is quoted
  const line = (cells) => cells.map(csvCell).join(",") || '""';
  return [
    line(fields),
    ...rows.map((r) =>
      line(fields.map((f) => (Array.isArray(r[f]) ? joinList(r[f]) : r[f])))
    ),
  ]
    .join("\r\n")
    .trim();
}
