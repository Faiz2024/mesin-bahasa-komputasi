import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function ScrollCharacter() {
  const [greeting, setGreeting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => { clearTimeout(timerRef.current); }, []);

  return (
    <div data-scroll-character data-greeting={greeting} className="scroll-character fixed right-1 z-20 sm:right-3">
      <Button variant="ghost" aria-label="Sapa robot pembaca" title="Sapa robot pembaca" className="robot-button h-12 w-12 rounded-lg p-0 hover:bg-highlight/50 [&>svg]:size-full sm:h-14 sm:w-14" onClick={() => {
        clearTimeout(timerRef.current);
        setGreeting(true);
        timerRef.current = setTimeout(() => setGreeting(false), 1400);
      }}>
        <svg viewBox="0 0 100 100" aria-hidden="true" className="robot-illustration" fill="none">
          <ellipse cx="50" cy="92" rx="25" ry="3" fill="var(--primary)" opacity="0.12" />
          <g className="robot-body">
            <g className="robot-leg robot-leg-left"><path d="M38 75V87" stroke="var(--primary-deep)" strokeWidth="7" strokeLinecap="round" /><path d="M32 88H43" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" /></g>
            <g className="robot-leg robot-leg-right"><path d="M62 75V87" stroke="var(--primary-deep)" strokeWidth="7" strokeLinecap="round" /><path d="M57 88H68" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" /></g>
            <g className="robot-arm robot-arm-left"><path d="M30 58L22 66L19 73" stroke="var(--primary-glow)" strokeWidth="7" strokeLinecap="round" /><circle cx="19" cy="74" r="5" fill="var(--primary)" /></g>
            <g className="robot-arm robot-arm-right"><path d="M70 58L79 64L82 71" stroke="var(--primary-glow)" strokeWidth="7" strokeLinecap="round" /><circle cx="82" cy="72" r="5" fill="var(--primary)" /></g>
            <rect x="30" y="52" width="40" height="28" rx="10" fill="var(--primary)" />
            <rect x="38" y="59" width="24" height="13" rx="4" fill="var(--primary-foreground)" />
            <path d="M45 64L42 66L45 68M55 64L58 66L55 68" stroke="var(--primary)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <g className="robot-head">
              <path d="M50 23V15" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
              <circle className="robot-antenna" cx="50" cy="12" r="4" fill="var(--primary-glow)" stroke="var(--primary)" strokeWidth="2" />
              <rect x="17" y="32" width="8" height="14" rx="4" fill="var(--primary-glow)" />
              <rect x="75" y="32" width="8" height="14" rx="4" fill="var(--primary-glow)" />
              <rect x="23" y="23" width="54" height="34" rx="13" fill="var(--primary-glow)" stroke="var(--primary)" strokeWidth="2" />
              <rect x="29" y="29" width="42" height="22" rx="9" fill="var(--primary-foreground)" />
              <g className="robot-eyes" fill="var(--primary-deep)">
                <ellipse className="robot-eye-left" cx="40" cy="38" rx="3" ry="4" />
                <ellipse className="robot-eye-right" cx="60" cy="38" rx="3" ry="4" />
              </g>
              <path className="robot-smile" d="M45 44Q50 48 55 44" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
          <g className="robot-spark" stroke="var(--primary-glow)" strokeWidth="2.5" strokeLinecap="round"><path d="M85 16V24M81 20H89M13 22V28M10 25H16" /></g>
        </svg>
      </Button>
    </div>
  );
}