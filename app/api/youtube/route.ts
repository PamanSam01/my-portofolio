import { NextResponse } from "next/server";

// Auto-sync for the Films section.
// Reads the channel's public YouTube RSS feed (no API key needed) and
// returns the latest uploads. The client merges these with the curated
// film list in lib/data.ts and deduplicates by video ID.
// Cached for 1 hour, so a new upload appears within about an hour
// (YouTube's own RSS feed can also lag a little after publishing).

export const revalidate = 3600;

const HANDLE = "Mrsamweb3";
const FEED_LIMIT = 15;

type FeedVideo = {
  videoId: string;
  title: string;
  published: string;
  url: string;
  thumbnail: string;
};

async function resolveChannelId(): Promise<string | null> {
  if (process.env.YOUTUBE_CHANNEL_ID) return process.env.YOUTUBE_CHANNEL_ID;
  try {
    const res = await fetch(`https://www.youtube.com/@${HANDLE}`, {
      headers: { "accept-language": "en-US,en;q=0.9" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match =
      html.match(/"channelId":"(UC[\w-]{22})"/) ??
      html.match(/"externalId":"(UC[\w-]{22})"/) ??
      html.match(/channel\/(UC[\w-]{22})/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function parseFeed(xml: string): FeedVideo[] {
  const videos: FeedVideo[] = [];
  for (const entry of xml.split("<entry>").slice(1)) {
    const videoId = entry.match(/<yt:videoId>([\w-]{6,})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]*)<\/published>/)?.[1] ?? "";
    if (!videoId || !title) continue;
    videos.push({
      videoId,
      title: decodeEntities(title),
      published,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    });
    if (videos.length >= FEED_LIMIT) break;
  }
  return videos;
}

export async function GET() {
  const channelId = await resolveChannelId();
  if (!channelId) {
    return NextResponse.json({ videos: [] }, { status: 200 });
  }
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return NextResponse.json({ videos: [] }, { status: 200 });
    const videos = parseFeed(await res.text());
    return NextResponse.json(
      { videos },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    // Feed failure must never break the page; client keeps curated list.
    return NextResponse.json({ videos: [] }, { status: 200 });
  }
}
