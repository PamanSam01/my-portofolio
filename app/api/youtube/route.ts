import { NextResponse } from "next/server";

// Auto-sync for the Films section.
// Reads the channel's public YouTube RSS feed (no API key needed) and
// returns the latest uploads. The client merges these with the curated
// film list in lib/data.ts and deduplicates by video ID.
// Cached for 5 minutes, so a new upload appears within a few minutes
// (YouTube's own RSS feed can also lag a little after publishing).

export const revalidate = 300;

const HANDLE = "Mrsamweb3";
const CHANNEL_ID = "UC4S5koRbyGiJsXSD_H6ARkQ";
const FEED_LIMIT = 15;

// Shown when YouTube's RSS feed is unreachable (it intermittently
// returns 503), so the newest uploads never vanish from the list.
const FALLBACK: FeedVideo[] = [
  {
    videoId: "pJBzf8AfaIE",
    title: "Dompet Kosong, Tagihan Numpuk, Terus Pulung Turun — PULUNG Versi Film Anime",
    published: "2026-12-20T14:26:13Z",
    url: "https://www.youtube.com/watch?v=pJBzf8AfaIE",
    thumbnail: "https://i.ytimg.com/vi/pJBzf8AfaIE/maxresdefault.jpg",
  },
  {
    videoId: "XSTyAD-i1Vg",
    title: "1 New Voicemail — From: Milo (Drop your pet's name!) #shorts",
    published: "",
    url: "https://www.youtube.com/watch?v=XSTyAD-i1Vg",
    thumbnail: "https://i.ytimg.com/vi/XSTyAD-i1Vg/maxresdefault.jpg",
  },
];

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
  const channelId = (await resolveChannelId()) ?? CHANNEL_ID;
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 300 } }
    );
    const videos = res.ok ? parseFeed(await res.text()) : [];
    return NextResponse.json(
      { videos: videos.length > 0 ? videos : FALLBACK },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    // Feed failure must never break the page; newest uploads stay listed.
    return NextResponse.json({ videos: FALLBACK }, { status: 200 });
  }
}
