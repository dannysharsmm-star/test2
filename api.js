export default async function handler(req, res) {
  if (req.method === "POST") {
    const { prompt } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    try {
      const response = await fetch("https://api.gemini.com/v1/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      res.status(200).json({ text: data.text || "No response from Gemini" });
    } catch (err) {
      res.status(500).json({ text: "Error calling Gemini API" });
    }
  } else {
    res.status(405).json({ text: "Method Not Allowed" });
  }
}
