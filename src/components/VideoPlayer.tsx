import { videoKind, videoUrl, videoTitle, videoCaption, youtubeId } from "@/lib/video";

export function VideoPlayer() {
  const ytId = videoKind === "youtube" ? youtubeId(videoUrl) : "";

  return (
    <section className="mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4 flex items-start gap-3">
        <span className="mt-1.5 h-6 w-1.5 shrink-0 rounded-full bg-gradient-primary" />
        <span>Video Penjelasan</span>
      </h2>

      <figure className="overflow-hidden rounded-2xl border border-border bg-paper shadow-soft">
        <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <figcaption className="font-display text-base font-semibold text-navy">{videoTitle}</figcaption>
        </div>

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
          <div className="aspect-video w-full bg-navy grid place-items-center px-6 text-center">
            <p className="max-w-md font-mono text-sm text-primary-foreground/70">
              Video penjelasan akan segera ditampilkan di sini.
            </p>
          </div>
        )}
      </figure>

      <p className="mt-3 text-sm text-muted-foreground">{videoCaption}</p>
    </section>
  );
}
