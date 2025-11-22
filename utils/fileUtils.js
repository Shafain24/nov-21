import fs from "fs";
import path from "path";

// Paths to JSON files
export const booksPath = path.resolve("./books.json");
export const membersPath = path.resolve("./members.json");

// Read JSON file
export const readJSON = (filePath) => JSON.parse(fs.readFileSync(filePath, "utf-8"));

// Write JSON file
export const writeJSON = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
};
