import type { Video } from "@/lib/videos";

export function VideoEmbed({ video }: { video: Video }) {
  return (
    <iframe
      className="aspect-[9/16] w-full rounded-lg"
      src={`https://www.youtube-nocookie.com/embed/${video.id}`}
      title={video.title}
      loading="lazy"
      allow="encrypted-media; picture-in-picture"
      allowFullScreen
    />
  );
}
