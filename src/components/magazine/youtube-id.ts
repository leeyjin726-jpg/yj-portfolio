const ID_PATTERN = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})(?![\w-])/;

/** Extracts the 11-character video id from any common YouTube link, or null. */
export function getYoutubeId(url?: string | null): string | null {
  return url?.match(ID_PATTERN)?.[1] ?? null;
}
