import express from "express";
import path from "path";
import { handleChat } from "./server/chat.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.post("/api/chat", express.text({ type: "*/*", limit: "32kb" }), async (req, res) => {
    const rawBody = typeof req.body === "string" ? req.body : "";
    const { status, body, headers } = await handleChat(rawBody, req.ip ?? "unknown");
    res.status(status).set(headers ?? {}).json(body);
  });

  let isProd = process.env.NODE_ENV === "production";
  
  // Vite middleware for development
  let viteLoaded = false;
  if (!isProd) {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
      viteLoaded = true;
    } catch (e) {
      console.log("Vite not found, falling back to production static serving.");
      isProd = true;
    }
  }
  
  if (isProd || !viteLoaded) {
    const distPath = __dirname;
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
