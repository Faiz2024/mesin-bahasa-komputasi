import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RobotIllustration } from "./RobotIllustration";
import { RobotChat } from "./RobotChat";

export function ScrollCharacter() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("apa-itu");
  useEffect(() => {
    const show = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string") setTopic(event.detail);
      setOpen(true);
    };
    const update = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string") setTopic(event.detail);
    };
    window.addEventListener("robot-chat-open", show);
    window.addEventListener("robot-topic-change", update);
    return () => { window.removeEventListener("robot-chat-open", show); window.removeEventListener("robot-topic-change", update); };
  }, []);
  return (
    <>
      <div data-scroll-character data-greeting={open} className="scroll-character fixed right-1 z-30 sm:right-3">
        <Button variant="ghost" aria-label="Buka percakapan robot AI" aria-expanded={open} title="Tanya robot AI" className="robot-button h-12 w-12 rounded-lg p-0 hover:bg-highlight/50 [&>svg]:size-full sm:h-14 sm:w-14" onClick={() => setOpen(!open)}><RobotIllustration /></Button>
      </div>
      {open && <RobotChat topic={topic} onClose={() => setOpen(false)} />}
    </>
  );
}
