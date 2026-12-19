const SITE_URL = "https://tarun-r-s-portfolio.vercel.app";
const HOST = "tarun-r-s-portfolio.vercel.app";
const INDEX_NOW_KEY = "b7e4c2a9f1d8436e9a5c0d2f6b8e1a34";
const INDEX_NOW_ENDPOINT = "https://api.indexnow.org/indexnow";

async function submitToIndexNow(urls) {
  const payload = {
    host: HOST,
    key: INDEX_NOW_KEY,
    keyLocation: `${SITE_URL}/${INDEX_NOW_KEY}.txt`,
    urlList: urls,
  };

  console.log(`\nSubmitting ${urls.length} URL(s) to IndexNow...\n`);
  urls.forEach((url) => console.log(`   - ${url}`));

  try {
    const response = await fetch(INDEX_NOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok || response.status === 202) {
      console.log("\nSuccess! URLs submitted to IndexNow.");
      console.log("Search engines will crawl these URLs soon.\n");
    } else {
      const text = await response.text();
      console.error(`\nIndexNow Error (${response.status}): ${text}\n`);
      process.exit(1);
    }
  } catch (error) {
    console.error("\nNetwork error:", error);
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);

  console.log("\nIndexNow - Instant Search Engine Notification\n");
  console.log(`   Host: ${HOST}`);
  console.log(`   Key:  ${INDEX_NOW_KEY.slice(0, 8)}...`);

  let urls = [];

  if (args.length > 0) {
    urls = args.map((arg) => {
      if (arg.startsWith("http")) return arg;
      if (arg.startsWith("/")) return `${SITE_URL}${arg}`;
      return `${SITE_URL}/${arg}`;
    });
  } else {
    urls = [SITE_URL];
  }

  if (urls.length === 0) {
    console.warn("\nNo URLs to submit.\n");
    process.exit(0);
  }

  await submitToIndexNow(urls);
}

main();
