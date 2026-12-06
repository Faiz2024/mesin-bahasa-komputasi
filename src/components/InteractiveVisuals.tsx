import { useEffect, useState } from "react";
import { Activity, Check, CheckCircle2, Circle, Pause, Play, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ClassDiagram } from "@/components/Materi";
import { classDetails, evaluateSat, growthCurves, growthValue, type GrowthKind } from "@/lib/complexity-visuals";

const numberFormat = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const chartX = (n: number) => 48 + ((n - 2) / 22) * 490;
const chartY = (value: number) => 218 - (Math.log2(Math.max(1, value)) / 24) * 190;

export function GrowthLab() {
  const [n, setN] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState<GrowthKind[]>(["log", "linear", "quadratic", "exponential"]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setN((current) => Math.min(24, current + 1)), 600);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (n === 24) setPlaying(false);
  }, [n]);

  return (
    <div className="my-6 border-y border-border py-6" aria-label="Simulasi pertumbuhan kompleksitas">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-bold text-navy"><Activity className="size-5 text-primary" />Pertumbuhan kompleksitas</p>
          <p className="mt-1 text-xs text-muted-foreground">Fungsi pertumbuhan ideal · bukan waktu eksekusi nyata</p>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="outline" aria-label={playing ? "Jeda simulasi" : "Putar simulasi"} title={playing ? "Jeda simulasi" : "Putar simulasi"} onClick={() => {
            if (playing) setPlaying(false);
            else { if (n === 24) setN(2); setPlaying(true); }
          }}>{playing ? <Pause /> : <Play />}</Button>
          <Button size="icon" variant="outline" aria-label="Atur ulang simulasi" title="Atur ulang simulasi" onClick={() => { setPlaying(false); setN(10); }}><RotateCcw /></Button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Kurva pertumbuhan">
        {growthCurves.map((curve) => (
          <Button key={curve.id} variant="outline" aria-pressed={visible.includes(curve.id)} className={`justify-start ${curve.color} ${visible.includes(curve.id) ? "border-current bg-muted" : "opacity-50"}`} onClick={() => setVisible((current) => current.includes(curve.id) ? current.filter((id) => id !== curve.id) : [...current, curve.id])}>
            {visible.includes(curve.id) ? <Check /> : <Circle />}<span className="font-mono">{curve.label}</span>
          </Button>
        ))}
      </div>

      <svg viewBox="0 0 570 250" className="mt-3 w-full overflow-visible" role="img" aria-label={`Grafik pertumbuhan dengan skala vertikal logaritmik, ukuran input ${n}`}>
        {[0, 8, 16, 24].map((power) => (
          <g key={power}>
            <line x1="48" x2="538" y1={218 - power / 24 * 190} y2={218 - power / 24 * 190} stroke="var(--border)" strokeDasharray="4 5" />
            <text x="38" y={222 - power / 24 * 190} textAnchor="end" fill="var(--muted-foreground)" fontSize="11">{power === 0 ? "1" : `2^${power}`}</text>
          </g>
        ))}
        {[2, 6, 10, 14, 18, 24].map((value) => <text key={value} x={chartX(value)} y="240" textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{value}</text>)}
        <line x1={chartX(n)} x2={chartX(n)} y1="22" y2="218" stroke="var(--muted-foreground)" strokeDasharray="3 5" />
        {growthCurves.filter((curve) => visible.includes(curve.id)).map((curve) => (
          <g key={curve.id} className={curve.color}>
            <path d={Array.from({ length: 89 }, (_, i) => {
              const input = 2 + i / 4;
              return `${i === 0 ? "M" : "L"}${chartX(input)},${chartY(growthValue(curve.id, input))}`;
            }).join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={chartX(n)} cy={chartY(growthValue(curve.id, n))} r="5" fill="currentColor" stroke="var(--paper)" strokeWidth="2" />
          </g>
        ))}
      </svg>
      <p className="text-right text-[11px] text-muted-foreground">Sumbu Y: skala log₂ · Sumbu X: ukuran input n</p>

      <div className="mt-5 flex items-center gap-5">
        <label className="shrink-0 font-mono text-sm text-primary" id="input-size-label">n = <output data-testid="input-size">{n}</output></label>
        <Slider aria-labelledby="input-size-label" min={2} max={24} step={1} value={[n]} onValueChange={(value) => { const next = value[0]; if (next !== undefined) { setPlaying(false); setN(next); } }} />
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
        {growthCurves.map((curve) => (
          <div key={curve.id} className={`border-l-2 border-current pl-3 ${curve.color} ${visible.includes(curve.id) ? "" : "opacity-40"}`}>
            <dt className="text-xs">{curve.name}</dt>
            <dd className="mt-1 break-words font-mono text-lg font-bold" data-testid={`growth-${curve.id}`}>{numberFormat.format(growthValue(curve.id, n))}</dd>
            <dd className="text-[11px] text-muted-foreground">{curve.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function SatLab() {
  const [values, setValues] = useState({ A: false, B: false, C: false });
  const result = evaluateSat(values.A, values.B, values.C);
  return (
    <div className="my-6 border-y border-border py-6" aria-label="Verifikasi sertifikat SAT">
      <p className="font-display text-lg font-bold text-navy">Satu sertifikat, dua klausa</p>
      <p className="mt-2 font-mono text-sm text-primary">(A ∨ B) ∧ (¬A ∨ C)</p>
      <div className="my-5 grid grid-cols-3 gap-2">
        {(["A", "B", "C"] as const).map((variable) => (
          <Button key={variable} role="switch" aria-checked={values[variable]} aria-label={`Nilai ${variable}`} variant={values[variable] ? "default" : "outline"} className="h-auto min-h-20 flex-col gap-1" onClick={() => setValues((current) => ({ ...current, [variable]: !current[variable] }))}>
            <span className="font-mono text-xl">{variable}</span>
            <span className="flex items-center gap-1 text-xs">{values[variable] ? <Check /> : <X />}{values[variable] ? "Benar" : "Salah"}</span>
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        {[{ name: "A ∨ B", value: result.first }, { name: "¬A ∨ C", value: result.second }].map((clause) => (
          <div key={clause.name} className={`flex flex-wrap items-center justify-between gap-2 border-b-2 pb-3 ${clause.value ? "border-chart-log text-chart-log" : "border-destructive text-destructive"}`}>
            <span className="font-mono">{clause.name}</span><span className="flex items-center gap-1 text-xs">{clause.value ? <Check className="size-4" /> : <X className="size-4" />}{clause.value ? "Benar" : "Salah"}</span>
          </div>
        ))}
      </div>
      <div aria-live="polite" className={`mt-5 flex items-start gap-3 ${result.satisfied ? "text-chart-log" : "text-destructive"}`}>
        {result.satisfied ? <CheckCircle2 className="mt-1 size-6 shrink-0" /> : <X className="mt-1 size-6 shrink-0" />}
        <div><p className="font-display font-bold">{result.satisfied ? "Sertifikat valid" : "Sertifikat belum memenuhi rumus"}</p><p className="mt-1 text-sm text-foreground">{result.satisfied ? "Kedua klausa benar. Penugasan ini membuktikan bahwa rumus dapat dipenuhi." : "Setidaknya satu klausa salah. Penugasan ini gagal, tetapi rumus masih bisa memiliki penugasan lain yang valid."}</p></div>
      </div>
    </div>
  );
}

export function ClassExplorer() {
  const [selected, setSelected] = useState("P");
  const detail = classDetails.find((item) => item.id === selected);
  return (
    <div className="space-y-4">
      <ClassDiagram />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Jelajahi kelas kompleksitas">
        {classDetails.map((item) => <Button key={item.id} variant={selected === item.id ? "default" : "outline"} aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>{item.id}</Button>)}
      </div>
      {detail && <div aria-live="polite" className="min-h-64 border-l-2 border-primary py-2 pl-4 sm:min-h-44">
        <p className="font-mono text-xs text-primary">{detail.relation}</p>
        <h3 className="mt-2 font-display text-lg font-bold text-navy">{detail.title}</h3>
        <p className="mt-2 text-sm font-semibold">{detail.example}</p>
        <p className="mt-2 text-sm text-muted-foreground">{detail.detail}</p>
      </div>}
    </div>
  );
}