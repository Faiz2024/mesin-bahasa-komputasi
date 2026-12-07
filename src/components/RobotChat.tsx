import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Bot, X, Send, LoaderCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { askRobot } from "@/lib/robot-chat.functions";
import { getGuideTopic } from "@/lib/robot-guide";

type Message = { role: "user" | "assistant"; content: string };

export function RobotChat({ topic, onClose }: { topic: string; onClose: () => void }) {
  const guide = getGuideTopic(topic);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const request = useServerFn(askRobot);
  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy, error]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [onClose]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next); setInput(""); setError(""); setBusy(true);
    try {
      const result = await request({ data: { topic, messages: next.slice(-12) } });
      if (result.error) { setError(result.error); setInput(content); setMessages(messages); }
      else setMessages([...next, { role: "assistant", content: result.answer }]);
    } catch {
      setError("Percakapan belum tersambung. Silakan coba kembali."); setInput(content); setMessages(messages);
    } finally { setBusy(false); }
  }

  return (
    <section role="dialog" aria-label="Percakapan dengan robot AI" className="robot-chat fixed bottom-20 right-3 z-40 flex w-[calc(100%-1.5rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-primary/25 bg-popover shadow-lift sm:bottom-6 sm:right-20">
      <header className="flex items-center gap-3 border-b border-border bg-secondary px-4 py-3">
        <Bot className="size-6 text-primary" />
        <div className="min-w-0 flex-1"><h2 className="text-sm font-semibold text-navy">Robot Tutor AI</h2><p className="truncate text-xs text-muted-foreground">{guide.title}</p></div>
        <Button size="icon" variant="ghost" title="Percakapan baru" aria-label="Percakapan baru" disabled={busy} onClick={() => { setMessages([]); setError(""); }}><RotateCcw /></Button>
        <Button size="icon" variant="ghost" title="Tutup percakapan" aria-label="Tutup percakapan" onClick={onClose}><X /></Button>
      </header>
      <div role="log" aria-live="polite" aria-busy={busy} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        <div className="rounded-lg bg-secondary p-3 text-sm leading-relaxed">Halo! Aku siap menemanimu belajar. {guide.tip}</div>
        {messages.length === 0 && <Button variant="outline" className="h-auto w-full whitespace-normal py-3 text-left text-xs" onClick={() => void send(guide.question)}>{guide.question}<Send className="ml-auto" /></Button>}
        {messages.map((message, index) => <div key={index} data-chat-role={message.role} className={`whitespace-pre-wrap break-words rounded-lg p-3 text-sm leading-relaxed ${message.role === "user" ? "ml-8 bg-primary text-primary-foreground" : "mr-3 bg-muted text-foreground"}`}>{message.content}</div>)}
        {busy && <p className="flex items-center gap-2 text-xs text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />Sedang menyusun penjelasan…</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div ref={bottom} />
      </div>
      <form className="flex items-end gap-2 border-t border-border p-3" onSubmit={(event) => { event.preventDefault(); void send(input); }}>
        <textarea ref={inputRef} aria-label="Pertanyaan untuk robot" placeholder="Tanyakan tentang materi…" rows={2} maxLength={2000} value={input} disabled={busy} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void send(input); } }} className="min-w-0 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <Button type="submit" size="icon" disabled={busy || !input.trim()} aria-label="Kirim pertanyaan" title="Kirim pertanyaan"><Send /></Button>
      </form>
      <p className="px-4 pb-3 text-[10px] text-muted-foreground">Jawaban AI dapat keliru. Cocokkan dengan materi.</p>
    </section>
  );
}