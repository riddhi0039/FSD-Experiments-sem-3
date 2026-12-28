import { writeFile, readFile, appendFile, unlink, mkdir, readdir, rm } from "node:fs/promises";

const fileName = "notes.txt";
const folderName = "demo-folder";

try {
  await mkdir(folderName, { recursive: true });
  await writeFile(fileName, "FSD Workshop-I\n", "utf8");
  console.log("File created.");

  const original = await readFile(fileName, "utf8");
  console.log("Original content:\n" + original.trimEnd());

  await appendFile(fileName, "Learning Node.js file system module.\n", "utf8");
  const updated = await readFile(fileName, "utf8");
  console.log("\nUpdated content:\n" + updated.trimEnd());

  await writeFile(`${folderName}/info.txt`, "Directory CRUD demonstration.\n", "utf8");
  console.log("\nDirectory files:", await readdir(folderName));

  await unlink(fileName);
  console.log("\nFile deleted.");
  await rm(folderName, { recursive: true, force: true });
  console.log("Directory deleted.");
} catch (error) {
  console.error("File-system operation failed:", error.message);
  process.exitCode = 1;
}
