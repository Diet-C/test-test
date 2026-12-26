const webpush = require("web-push");

const config = JSON.parse(process.env.PUSH_CONFIG);
const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
const now = new Date();
const zone = "America/New_York";
const day = new Intl.DateTimeFormat("en-US", { timeZone: zone, weekday: "long", month: "long", day: "numeric" }).format(now);

webpush.setVapidDetails(`https://${owner.toLowerCase()}.github.io/${repo}/`, config.publicKey, config.privateKey);

const payload = JSON.stringify({
  title: "Examining the Scriptures Daily",
  body: `${day}. Tap to read today's text.`,
  url: `https://${owner.toLowerCase()}.github.io/${repo}/?go`
});

webpush.sendNotification(config.subscription, payload, { TTL: 43200, urgency: "high" })
  .then(r => console.log("Sent:", r.statusCode))
  .catch(e => { console.error("Failed:", e.statusCode, e.body); process.exit(1); });
