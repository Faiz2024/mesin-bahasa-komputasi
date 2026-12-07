import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RobotIllustration } from "./RobotIllustration";
import { getGuideTopic, openRobotChat } from "@/lib/robot-guide";

export function SectionGuide({ topic }: { topic: string }) {
  const guide = getGuideTopic(topic);
  return (
    <aside data-robot-guide={topic} className="section-guide relative mb-5 flex items-center gap-3 border-b border-dashed border-primary/25 pb-4">
      <Button variant="ghost" className="guide-robot h-16 w-16 shrink-0 p-0 [&>svg]:size-full" aria-label={`Tanya AI tentang ${guide.title}`} title={`Tanya AI tentang ${guide.title}`} onClick={() => openRobotChat(topic)}>
        <RobotIllustration />
      </Button>
      <div className="min-w-0 flex-1">
        <p className="mb-1 font-mono text-[10px] uppercase text-primary">Poin penting</p>
        <p className="text-sm leading-relaxed text-foreground">{guide.tip}</p>
      </div>
      <Button size="icon" variant="ghost" className="shrink-0 text-primary" aria-label={`Buka percakapan ${guide.title}`} title="Tanya lebih lanjut" onClick={() => openRobotChat(topic)}><MessageCircle /></Button>
    </aside>
  );
}