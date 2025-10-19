// /api/vibe.js
export default function handler(req, res) {
  res.status(200).json({
    message: "Vibe proxy is live 🔮"
  });
}
