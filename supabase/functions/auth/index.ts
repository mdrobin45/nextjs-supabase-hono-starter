import { Hono } from "jsr:@hono/hono";
import { withCors } from "../../_shared/withCors.ts";

const functionName = "auth";
const app = new Hono().basePath(`/${functionName}`);

// Routes
app.get("/", (c) => c.json({ message: "Hello World" }));

Deno.serve(withCors(app));
