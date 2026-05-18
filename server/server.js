const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { runServerStartupLogs } = require("./shared/lib/serverStartup.js");
const { giveaways, stats } = require("./shared/data");

async function createViteMiddlewares() {
  const { createServer } = require("vite");
  return await createServer({
    // Use Vite default root (project root)
    configFile: false,
    server: { middlewareMode: true, host: "127.0.0.1" },
    appType: "spa",
  });
}

function createApp({ staticDir, devVite } = {}) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // API
  app.get("/api/config", (req, res) => {
    res.json({ giveawayName: process.env.GIVEAWAY_NAME || "Giveaway" });
  });
  app.get("/api/giveaways", (req, res) => res.json({ items: giveaways }));
  app.get("/api/stats", (req, res) => res.json(stats));
  app.post("/api/giveaways/:id/join", (req, res) => {
    const found = giveaways.find((g) => g.id === req.params.id);
    if (!found) return res.status(404).json({ error: "not_found" });
    found.entries += 1;
    return res.json({ ok: true, giveaway: found });
  });

  if (devVite) {
    app.use(devVite.middlewares);
    return app;
  }

  // Production static
  if (staticDir) {
    app.use(express.static(staticDir));
    app.get(/.*/, (req, res) =>
      res.sendFile(path.join(staticDir, "index.html")),
    );
  }

  return app;
}

async function main() {
  const port = Number(process.env.PORT) || 1007;
  const mode = (process.env.NODE_ENV || "development").toLowerCase();
  const isDev = mode !== "production";
  runServerStartupLogs();

  if (isDev) {
    const vite = await createViteMiddlewares();
    const app = createApp({ devVite: vite });
    app.listen(port, "0.0.0.0", () => {
      console.log(`Dev server: http://127.0.0.1:${port}/`);
    });
    return;
  }

  const staticDir = path.join(__dirname, "..", "dist");
  const indexPath = path.join(staticDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing built site: ${indexPath}\nRun: npm run build`);
  }

  const app = createApp({ staticDir });
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server: http://127.0.0.1:${port}/`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
