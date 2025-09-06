const fetch = require("node-fetch");

module.exports = async (req, res) => {
  try {
    // slug = array dari path setelah /api/proxy/
    const slug = req.query.slug ? req.query.slug.join("/") : "";
    // ambil query string, misal ?target=xxxx
    const query = req.url.includes("?") ? "?" + req.url.split("?")[1] : "";

    // URL tujuan API asli
    const targetUrl = `http://139.59.106.16:2738/${slug}${query}`;

    console.log("👉 Forwarding to:", targetUrl);

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "*/*"
      },
      body: req.method !== "GET" && req.method !== "HEAD" ? req : undefined,
    });

    // forward status + body
    res.status(response.status);
    const text = await response.text();
    res.send(text);

  } catch (err) {
    console.error("❌ Proxy error:", err);
    res.status(500).json({ error: "Proxy error", detail: err.message });
  }
};
