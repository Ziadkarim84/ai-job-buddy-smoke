import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // allow extension to call localhost
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, msg: "Hello from backend!" });
});

// simple endpoint to echo job-title + resume snippet (for later)
app.post("/generate-cover", (req, res) => {
  // For smoke test we just echo back
  const { jobTitle, resumeSummary } = req.body;
  return res.json({
    jobTitle,
    resumeSummary,
    cover: `Hello — this is a smoke-test cover for ${jobTitle}.`
  });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
