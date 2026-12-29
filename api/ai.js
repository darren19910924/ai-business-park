export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "尚未設定 GEMINI_API_KEY 環境變數" });
  }
  try {
    const { prompt } = req.body || {};
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: String(prompt || "") }] }]
        })
      }
    );
    const data = await resp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return res.status(200).json({ reply, rawError: data?.error?.message || null });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
