import { useState } from "react";
import { decodeJson } from "../lib/teson";

const SAMPLE = JSON.stringify(
  [
    { id: 1, name: "Alice", role: "Engineer", skills: ["Python", "SQL"] },
    { id: 2, name: "Bob", role: "Designer", skills: ["Figma"] },
    { id: 3, name: "Chitra", role: "Analyst", skills: ["Excel", "SQL"] },
  ],
  null,
  2
);

const TesonDemo = () => {
  const [json, setJson] = useState(SAMPLE);
  let csv = "";
  let error = "";
  try {
    csv = decodeJson(json);
  } catch (e) {
    error = e.message;
  }
  // Compare with minified JSON, so whitespace does not flatter the result
  const before = error ? 0 : JSON.stringify(JSON.parse(json)).length;
  const saved = Math.round((1 - csv.length / before) * 100);

  return (
    <div className="demo">
      <label htmlFor="teson-in" className="font-semibold">
        JSON in (edit it)
      </label>
      <textarea
        id="teson-in"
        rows={9}
        spellCheck={false}
        value={json}
        onChange={(e) => setJson(e.target.value)}
        aria-describedby="teson-result"
        className="field mt-2 font-mono text-sm"
      />
      <p className="mt-4 font-semibold">CSV out</p>
      <pre className="mt-2 min-h-[6.5rem] overflow-x-auto font-mono text-sm leading-6 text-ok">
        {csv}
      </pre>
      <p id="teson-result" role="status" className="mt-3 min-h-[3rem]">
        {error ? (
          <span className="text-fail">Not valid input: {error}</span>
        ) : (
          `${before} characters of minified JSON become ${csv.length}. ${
            saved > 0
              ? `That is ${saved}% less text to send to a model.`
              : "This input is too small or irregular to benefit."
          }`
        )}
      </p>
    </div>
  );
};

export default TesonDemo;
