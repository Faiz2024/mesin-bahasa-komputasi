import { videoKind, videoUrl, videoTitle, videoCaption, youtubeId } from "@/lib/video";

export function VideoPlayer() {
  const ytId = videoKind === "youtube" ? youtubeId(videoUrl) : "";

  return (
    <section id="video" className="mb-8 scroll-mt-24">
      <figure data-scroll-reveal className="relative overflow-hidden rounded-3xl border border-border/70 bg-paper/85 p-4 shadow-soft backdrop-blur-sm sm:p-5">
        <div className="mb-4 flex items-center gap-3 px-1">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <figcaption className="font-display text-lg font-semibold text-navy">{videoTitle}</figcaption>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-navy shadow-soft">
          {ytId ? (
            <iframe
              className="aspect-video w-full border-0 bg-navy"
              src={`https://www.youtube-nocookie.com/embed/${ytId}`}
              title={videoTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : videoKind === "file" && videoUrl ? (
            <video
              className="mx-auto aspect-[9/16] max-h-[70vh] w-full bg-navy object-contain"
              src={videoUrl}
              aria-label={videoTitle}
              controls
              playsInline
              preload="metadata"
            />
          ) : (
            <div className="grid aspect-video w-full place-items-center bg-navy px-6 text-center">
              <p className="max-w-md font-mono text-sm text-primary-foreground/70">
                Video penjelasan akan segera ditampilkan di sini.
              </p>
            </div>
          )}
        </div>

        <p className="mt-3 px-1 text-sm leading-relaxed text-muted-foreground">{videoCaption}</p>
      </figure>
    </section>
  );
}
