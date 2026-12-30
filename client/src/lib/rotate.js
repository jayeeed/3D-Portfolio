// The order in which gemini-rotate tries keys and models
// (https://pypi.org/project/gemini-rotate/): models are taken in pairs, and for
// each pair every key tries the primary model, then the secondary one.
export function planAttempts({ models, spentKeys, downModels, keyCount }) {
  const attempts = [];
  for (let g = 0; g < models.length; g += 2) {
    for (let key = 0; key < keyCount; key++) {
      for (const model of models.slice(g, g + 2)) {
        const error = spentKeys.includes(key)
          ? "429 quota exhausted"
          : downModels.includes(model)
            ? "503 model overloaded"
            : null;
        attempts.push({ key, model, error });
        if (!error) return attempts;
      }
    }
  }
  return attempts;
}
