import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const texPath = path.join(__dirname, "Saimon_Ahmed_Resume.tex");
const publicDir = path.join(rootDir, "public");
const outPdf = path.join(publicDir, "Saimon_Ahmed_Resume.pdf");

fs.mkdirSync(publicDir, { recursive: true });

try {
  execSync(
    `pdflatex -interaction=nonstopmode -output-directory "${__dirname}" "${texPath}"`,
    { stdio: "inherit" }
  );
  const compiledPdf = path.join(__dirname, "Saimon_Ahmed_Resume.pdf");
  fs.copyFileSync(compiledPdf, outPdf);
  console.log(`Successfully compiled ${outPdf} via pdflatex.`);
} catch (err) {
  console.error("pdflatex compilation failed:", err);
  process.exit(1);
}
