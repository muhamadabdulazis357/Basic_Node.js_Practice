// import { mkdir } from "node:fs";

const fs = require("fs");
const folderName = process.argv[2] || "Project";

// fs.mkdir("project", { recursive: true }, (err) => {
//   console.log("Inside callback function");
//   if (err) throw err;
// });

try {
  fs.mkdirSync(folderName);
  fs.writeFileSync(`${folderName}/index.html`, "");
  fs.writeFileSync(`${folderName}/app.js`, "");
  fs.writeFileSync(`${folderName}/app.css`, "");
  console.log("index.html created");
} catch (err) {
  console.log(err);
}

// console.log("After mkdir function");
