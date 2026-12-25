// app/api/check/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username")?.trim();
  const platformsParam = searchParams.get("platforms");
  if (!username || !/^[a-zA-Z0-9._-]{1,30}$/.test(username)) {
    return NextResponse.json({ error: "Invalid username" }, { status: 400 });
  }

  const encodedUsername = encodeURIComponent(username);
  const platforms = {
    instagram: `https://www.instagram.com/${encodedUsername}`,
    linkedin: `https://www.linkedin.com/in/${encodedUsername}`,
    facebook: `https://www.facebook.com/${encodedUsername}`,
    youtube: `https://www.youtube.com/@${encodedUsername}`,
    github: `https://github.com/${encodedUsername}`,
    x: `https://x.com/${encodedUsername}`,
    google: `https://gmail.com/${encodedUsername}`, // placeholder: Gmail doesn't use this
  } as const; // 'as const' makes the object keys literal types

  type PlatformKey = keyof typeof platforms;

  const allowedKeys = new Set<string>(Object.keys(platforms));
  const platformsToCheck: PlatformKey[] = platformsParam
    ? (platformsParam
        .split(",")
        .map((p) => p.trim())
        .filter((p) => allowedKeys.has(p)) as PlatformKey[])
    : [];

  const results: Record<string, string> = {};

  await Promise.all(
    platformsToCheck.map(async (platform) => {
      const url = platforms[platform];
      if (!url) {
        results[platform] = "unknown";
        return;
      }
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      try {
        let res;
        if (platform === "x") {
          // Use GET request for X (Twitter)
          res = await fetch(url, {
            method: "GET",
            redirect: "manual",
            signal: controller.signal,
          });
          const text = await res.text();
          // Check if the response contains a specific string indicating the user does not exist
          results[platform] = text.includes("Sorry, that page doesn’t exist!")
            ? "available"
            : "taken";
        } else {
          // Use HEAD request for other platforms
          res = await fetch(url, {
            method: "HEAD",
            redirect: "manual",
            signal: controller.signal,
          });
          results[platform] = res.status === 404 ? "available" : "taken";
        }
      } catch {
        results[platform] = "error";
      } finally {
        clearTimeout(timeoutId);
      }
    })
  );

  return NextResponse.json(results);
}
