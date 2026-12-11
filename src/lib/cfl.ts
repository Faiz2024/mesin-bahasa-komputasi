/** Leftmost derivation for S → aSb | ε, including the empty word. */
export function cflDerivation(pairs: number): string[] {
  const n = Math.max(0, Math.min(6, Math.floor(pairs)));
  const steps = ["S"];
  for (let i = 1; i <= n; i += 1) steps.push(`${"a".repeat(i)}S${"b".repeat(i)}`);
  steps.push(n === 0 ? "ε" : `${"a".repeat(n)}${"b".repeat(n)}`);
  return steps;
}

/** Trace a deterministic PDA for aⁿbⁿ; the bottom marker Z is implicit. */
export function cflStackTrace(word: string) {
  const rows = [{ read: "Mulai", remaining: word || "ε", stack: "Z", action: "Mulai di fase a" }];
  let depth = 0;
  let bPhase = false;
  for (let i = 0; i < word.length; i += 1) {
    const symbol = word[i];
    if (symbol === "a" && !bPhase) {
      depth += 1;
    } else if (symbol === "b" && depth > 0) {
      bPhase = true;
      depth -= 1;
    } else {
      rows.push({ read: symbol ?? "", remaining: word.slice(i + 1) || "ε", stack: `${"A".repeat(depth)}Z`, action: "Tidak ada transisi yang sesuai" });
      return { accepted: false, rows };
    }
    rows.push({ read: symbol ?? "", remaining: word.slice(i + 1) || "ε", stack: `${"A".repeat(depth)}Z`, action: symbol === "a" ? "Push A" : "Pop A" });
  }
  return { accepted: depth === 0, rows };
}