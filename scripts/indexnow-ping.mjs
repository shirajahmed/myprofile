/**
 * Submits all URLs from https://shirajahmed.com/sitemap.xml to IndexNow
 * (notifies Bing, Yandex, Seznam, Naver — and helps ChatGPT Search discovery).
 * Run after deploying: npm run seo:indexnow
 */
const HOST = "shirajahmed.com";
const KEY = "e4a9c2f81b704d6395e1a0b8c7d2f419";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function run() {
  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${sitemapRes.status}`);
  }
  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    m[1].trim()
  );

  if (urlList.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);
  if (!res.ok && res.status !== 202) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
