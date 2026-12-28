import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");

async function sendPage(fileName, res) {
  try {
    const html = await readFile(path.join(publicDir, fileName), "utf8");
    res.status(200).type("html").send(html);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Unable to load page");
  }
}

app.get("/", (_req, res) => sendPage("index.html", res));
app.get("/about", (_req, res) => sendPage("about.html", res));
app.get("/contact", (_req, res) => sendPage("contact.html", res));
app.use((_req, res) => res.status(404).send("Page not found"));

app.listen(3002, () => console.log("Open http://localhost:3002"));
