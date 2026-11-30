import { describe, expect, it } from "vitest";

import { extractYouTubeVideoId } from "@/lib/youtube-video-id";

describe("extractYouTubeVideoId", () => {
  const id = "AbCdEf12345";

  it.each([
    [id, id],
    [`https://www.youtube.com/watch?v=${id}`, id],
    [`https://youtu.be/${id}`, id],
    [`https://www.youtube.com/shorts/${id}`, id],
    [`https://youtube.com/embed/${id}`, id],
    [`https://m.youtube.com/live/${id}`, id],
  ])("extracts a video ID from %s", (input, expected) => {
    expect(extractYouTubeVideoId(input)).toBe(expected);
  });

  it.each([
    `https://youtube.com.attacker.example/watch?v=${id}`,
    `https://notyoutube.com/watch?v=${id}`,
    `https://example.com/watch?v=${id}`,
    `javascript:alert(1)`,
    "not a video URL",
    "short",
  ])("rejects unsupported or malformed input: %s", (input) => {
    expect(extractYouTubeVideoId(input)).toBe("");
  });
});
