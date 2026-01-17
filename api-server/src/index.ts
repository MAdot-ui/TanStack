import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { houses } from "./mock-data";

let db = {
  houses,
};

const app = new Hono();

app.use(logger());
app.use("/api/*", cors());
app.use("/images/*", cors());

app.get("/api/houses", (context) => {
  return context.json(db.houses);
});

app.get("/api/houses/:id", (context) => {
  const house = db.houses.find((h) => h.id === context.req.param("id"));
  if (!house) {
    return context.json({ error: "House not found" }, 404);
  }
  return context.json(house);
});

app.patch("/api/houses/:id", async (context) => {
  const id = context.req.param("id");
  const index = db.houses.findIndex((h) => h.id === id);
  
  if (index === -1) {
    return context.json({ error: "House not found" }, 404);
  }

  const house = await context.req.json();
  db.houses[index] = { ...db.houses[index], ...house };
  
  return new Response(null, { status: 204 });
});

// Static file serving for non-API routes only
app.get("*", serveStatic({ root: "./public" }));

serve({ fetch: app.fetch, port: 3001 }, (info) => {
  console.log(`API running on http://localhost:${info.port}`);
});
