import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

export default function ArchiveImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  fetchPriority,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div role="img" aria-label={alt || "Artwork unavailable"} className={`flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(217,154,84,0.12),transparent_65%),linear-gradient(135deg,#171619,#09090b)] ${className}`}>
        <div className="flex flex-col items-center gap-2 text-amber/50">
          <ImageIcon size={24} strokeWidth={1} />
          <span className="max-w-[80%] text-center font-mono text-[8px] uppercase tracking-[0.2em]">Artwork unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {!loaded && <span className="absolute inset-0 animate-pulse bg-charcoal" aria-hidden />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
