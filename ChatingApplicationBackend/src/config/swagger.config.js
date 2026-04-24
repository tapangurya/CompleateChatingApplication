const fs = require("fs");
const path = require("path");

function loadSwaggerSpec() {
  const filePath = path.join(__dirname, "../docs/AllApi.json");

  if (!fs.existsSync(filePath)) {
    throw new Error("docs/AllApi.json not found. Run the merge script first.");
  }

  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content);
}

// generate once at startup
const swaggerSpec = loadSwaggerSpec();

module.exports = swaggerSpec;

