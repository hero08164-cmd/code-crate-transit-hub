const VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeVideoId(value: string): string {
  const input = value.trim();
  if (VIDEO_ID_PATTERN.test(input)) return input;

  try {
    const url = new URL(input);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";

    const hostname = url.hostname.toLowerCase();
    const isShortLink = hostname === "youtu.be" || hostname.endsWith(".youtu.be");
    const isYouTubeHost = hostname === "youtube.com" || hostname.endsWith(".youtube.com");

    if (isShortLink) {
      const candidate = url.pathname.split("/").filter(Boolean)[0] ?? "";
      return VIDEO_ID_PATTERN.test(candidate) ? candidate : "";
    }

    if (!isYouTubeHost) return "";

    const directId = url.searchParams.get("v");
    if (directId) return VIDEO_ID_PATTERN.test(directId) ? directId : "";

    const parts = url.pathname.split("/").filter(Boolean);
    const marker = parts.findIndex((part) => ["embed", "shorts", "live"].includes(part));
    const candidate = marker >= 0 ? parts[marker + 1] ?? "" : "";
    return VIDEO_ID_PATTERN.test(candidate) ? candidate : "";
  } catch {
    return "";
  }
}
