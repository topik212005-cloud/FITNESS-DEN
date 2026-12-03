// Minimal secure OpenAI Responses API proxy for Fitness Den.
// Run with: OPENAI_API_KEY="your_key" node server.js
// Optional: PORT=3000
const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".webp":"image/webp",".mp4":"video/mp4",".txt":"text/plain; charset=utf-8"};
const apiKey = process.env.OPENAI_API_KEY;

const server = http.createServer(async (req,res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", chunk => { body += chunk; if (body.length > 20000) req.destroy(); });
    req.on("end", async () => {
      try {
        const { message } = JSON.parse(body || "{}");
        if (!message || typeof message !== "string" || message.length > 2000) {
          res.writeHead(400, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:"Please send a valid message."}));
        }
        if (!apiKey) {
          res.writeHead(503, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:"AI is not configured. Please contact Fitness Den on WhatsApp."}));
        }
        const response = await fetch("https://api.openai.com/v1/responses", {
          method:"POST",
          headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},
          body:JSON.stringify({
            model:"gpt-4.1-mini",
            instructions:"You are the website assistant for Fitness Den gym in Bengaluru, India. Be friendly, concise and helpful. Brand tagline: DARE TO BE GREAT. Audience: everyone. Instagram: https://www.instagram.com/fitnessden_d/ . Google Maps location: https://maps.app.goo.gl/2Xq5DkEX8YgqR7Av6 . WhatsApp contacts: +91 96326 59292 and +91 76765 61645. You may describe the site sections: facilities, member transformations and gym videos. Do not invent membership prices, offers, opening hours, trainer names, certifications or services. For exact prices, timings, trainer availability or bookings, ask the visitor to contact the gym on WhatsApp. Do not provide medical diagnoses or unsafe fitness advice.",
            input:message,
            max_output_tokens:350
          })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || "OpenAI request failed");
        const answer = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\\n");
        res.writeHead(200, {"Content-Type":"application/json","Cache-Control":"no-store"});
        res.end(JSON.stringify({reply:answer || "Please contact our team on WhatsApp for help."}));
      } catch (err) {
        res.writeHead(502, {"Content-Type":"application/json"});
        res.end(JSON.stringify({error:"The AI assistant is temporarily unavailable."}));
      }
    });
    return;
  }
  const requested = decodeURIComponent((req.url || "/").split("?")[0]);
  const safe = path.normalize(requested).replace(/^([.][.][/\\\\])+/, "");
  const file = path.join(ROOT, safe === "/" ? "index.html" : safe);
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, content) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, {"Content-Type":MIME[path.extname(file)] || "application/octet-stream"});
    res.end(content);
  });
});
server.listen(PORT, () => console.log(`Fitness Den website running at http://localhost:${PORT}`));
