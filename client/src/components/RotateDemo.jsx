import { useEffect, useState } from "react";
import { planAttempts } from "../lib/rotate";

const KEYS = [0, 1, 2];
const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
];

const toggle = (list, item) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

const RotateDemo = () => {
  const [spentKeys, setSpentKeys] = useState([0]);
  const [downModels, setDownModels] = useState([]);
  const attempts = planAttempts({
    models: MODELS,
    keyCount: KEYS.length,
    spentKeys,
    downModels,
  });
  const [shown, setShown] = useState(attempts.length);
  const done = shown >= attempts.length;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setShown(shown + 1), 280);
    return () => clearTimeout(timer);
  }, [shown, done]);

  const change = (update) => {
    update();
    setShown(Infinity);
  };
  const send = () =>
    setShown(
      matchMedia("(prefers-reduced-motion: reduce)").matches ? Infinity : 1
    );

  const last = attempts[attempts.length - 1];

  return (
    <div className="demo">
      <div className="grid gap-6 sm:grid-cols-2">
        <fieldset>
          <legend className="font-semibold">Keys out of quota</legend>
          {KEYS.map((key) => (
            <label key={key} className="check">
              <input
                type="checkbox"
                checked={spentKeys.includes(key)}
                onChange={() =>
                  change(() => setSpentKeys(toggle(spentKeys, key)))
                }
              />
              API key {key + 1}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend className="font-semibold">Models overloaded</legend>
          {MODELS.slice(0, 3).map((model) => (
            <label key={model} className="check">
              <input
                type="checkbox"
                checked={downModels.includes(model)}
                onChange={() =>
                  change(() => setDownModels(toggle(downModels, model)))
                }
              />
              {model}
            </label>
          ))}
        </fieldset>
      </div>
      <button type="button" className="btn btn-solid mt-5" onClick={send}>
        Send a request
      </button>
      <ol className="mt-5 min-h-[9rem] font-mono text-sm leading-7">
        {attempts.slice(0, shown).map((a) => (
          <li key={`${a.key}-${a.model}`} className="flex flex-wrap gap-x-3">
            <span>key {a.key + 1}</span>
            <span className="text-muted">{a.model}</span>
            <span className={a.error ? "text-fail" : "text-ok"}>
              {a.error || "200 OK"}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 min-h-[3rem]" role="status">
        {done &&
          (last.error
            ? "Every key and model failed, so the library raises AllClientsFailed."
            : attempts.length === 1
              ? "Answered on the first try."
              : `Your app gets an answer from key ${last.key + 1} after ${attempts.length - 1} failed ${attempts.length === 2 ? "try" : "tries"}, with no code of its own.`)}
      </p>
    </div>
  );
};

export default RotateDemo;
