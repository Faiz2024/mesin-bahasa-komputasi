import { useState } from "react";
import { ArrowRight, RotateCcw, StepForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cflDerivation, cflStackTrace } from "@/lib/cfl";

export function CflLab() {
  const [pairs, setPairs] = useState(3);
  const [word, setWord] = useState("aaabbb");
  const [step, setStep] = useState(0);
  const trace = cflStackTrace(word);
  const current = trace.rows[Math.min(step, trace.rows.length - 1)];
  const finished = step >= trace.rows.length - 1;

  return (
    <div className="my-6 border-y border-border bg-secondary/40 py-6">
      <h3 className="text-xl font-semibold text-navy">Dari aturan ke mesin</h3>
      <div className="mt-5">
        <label htmlFor="cfl-pairs" className="text-sm font-semibold">Jumlah pasangan: <span className="font-mono text-primary">n = {pairs}</span></label>
        <input id="cfl-pairs" type="range" min="0" max="6" value={pairs} onChange={(event) => setPairs(Number(event.target.value))} className="mt-3 block w-full accent-primary" />
        <div aria-live="polite" className="mt-4 flex min-h-20 flex-wrap items-center gap-2 font-mono text-sm">
          {cflDerivation(pairs).map((item, index) => <span key={index} className="inline-flex items-center gap-2">{index > 0 && <ArrowRight aria-hidden className="size-4 text-muted-foreground" />}<span className="rounded-md border border-border bg-paper px-3 py-2 text-primary">{item}</span></span>)}
        </div>
      </div>
      <div className="mt-6 border-t border-border pt-5">
        <label htmlFor="cfl-word" className="text-sm font-semibold">String yang diperiksa PDA</label>
        <input id="cfl-word" value={word} maxLength={12} onChange={(event) => { setWord(event.target.value); setStep(0); }} className="mt-2 block h-10 w-full rounded-md border border-input bg-paper px-3 font-mono text-sm focus-visible:outline-ring" />
        <div className="mt-3 flex flex-wrap gap-2">
          {["aaabbb", "aab", "abab", ""].map((sample) => <Button key={sample} variant="outline" size="sm" onClick={() => { setWord(sample); setStep(0); }}>{sample || "ε"}</Button>)}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3" aria-live="polite">
          <div><p className="text-xs text-muted-foreground">Simbol dibaca</p><p className="mt-2 font-mono text-lg text-navy">{current?.read}</p></div>
          <div><p className="text-xs text-muted-foreground">Sisa input</p><p className="mt-2 break-all font-mono text-lg text-navy">{current?.remaining}</p></div>
          <div><p className="text-xs text-muted-foreground">Stack · puncak di kiri</p><p className="mt-2 break-all font-mono text-lg text-primary">{current?.stack}</p></div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={() => setStep((value) => value + 1)} disabled={finished}><StepForward />Langkah berikutnya</Button>
          <Button variant="outline" size="icon" aria-label="Ulangi simulasi" title="Ulangi simulasi" onClick={() => setStep(0)}><RotateCcw /></Button>
          <p role="status" className={`text-sm font-semibold ${finished && !trace.accepted ? "text-destructive" : "text-primary"}`}>{finished ? (trace.accepted ? "Diterima: input habis dan stack kembali ke Z." : "Ditolak: urutan atau jumlah simbol tidak sesuai.") : current?.action}</p>
        </div>
      </div>
    </div>
  );
}