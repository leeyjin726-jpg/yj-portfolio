import { getYoutubeId } from "./youtube-id";

type Props = { url?: string | null; title: string };

export function ArticleVideo({ url, title }: Props) {
  const id = getYoutubeId(url);
  if (!id) return null;

  return (
    <div className="mb-12 aspect-video overflow-hidden rounded-[4px] bg-surface">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
