// convert-to-base64.js
const fs = require("fs");
const path = require("path");

const serviceAccountPath = path.join(
  __dirname,
  "./script/bilingualsite-ee6f8-firebase-adminsdk-fbsvc-c5303ad4e0.json"
);

try {
  const serviceAccount = JSON.parse(
    fs.readFileSync(serviceAccountPath, "utf8")
  );
  const base64String = Buffer.from(JSON.stringify(serviceAccount)).toString(
    "base64"
  );
} catch (error) {
  console.error("❌ Error:", error.message);
}
