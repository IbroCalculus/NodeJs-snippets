import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Example: demo_text.txt in the same folder as this script
const filePath = path.join(__dirname, "demo_text.txt");         // CHECK: files.js
console.log(`The file path is: ${filePath}`);
const content = await readFile(filePath, "utf8");

console.log(content);
