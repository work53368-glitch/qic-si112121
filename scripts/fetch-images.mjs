const res = await fetch("https://qic.online/en/car-insurance");
const html = await res.text();
const portal = [...html.matchAll(/https:\/\/portal\.static\.qic\.online[^"']+/g)].map((m) => m[0]);
const webcdn = [...html.matchAll(/https:\/\/qic\.online\/web-cdn[^"']+/g)].map((m) => m[0]);
console.log("portal:", [...new Set(portal)].join("\n"));
console.log("webcdn:", [...new Set(webcdn)].join("\n"));
