import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const pdfPath = "public/files/CV-Tran-Xuan-Bac-2026.pdf";
const cvHtml = readFileSync("public/files/CV-Tran-Xuan-Bac.html", "utf8");
const heroVue = readFileSync("src/features/home/components/Hero.vue", "utf8");
const contactVue = readFileSync("src/features/home/components/Contact.vue", "utf8");
const indexHtml = readFileSync("index.html", "utf8");
const enMessages = readFileSync("src/i18n/messages/namespaces/common/en.json", "utf8");
const viMessages = readFileSync("src/i18n/messages/namespaces/common/de.json", "utf8");

assert.equal(existsSync(pdfPath), true, `CV PDF file should exist: ${pdfPath}`);

assert.match(
  heroVue,
  /const cvPagePath = `\$\{import\.meta\.env\.BASE_URL\}files\/CV-Tran-Xuan-Bac\.html\?v=20261216-objective`;/,
  "Hero Download CV button should open the cache-busted CV page first",
);
assert.match(
  contactVue,
  /const cvPagePath = `\$\{import\.meta\.env\.BASE_URL\}files\/CV-Tran-Xuan-Bac\.html\?v=20261216-objective`;/,
  "Contact Download CV link should open the cache-busted CV page first",
);
assert.doesNotMatch(
  heroVue,
  /download="CV-Tran-Xuan-Bac\.pdf"/,
  "Hero Download CV button should not download the PDF directly",
);

assert.match(
  cvHtml,
  /<a\s+href="\.\/CV-Tran-Xuan-Bac-2026\.pdf\?v=20261216-objective"\s+download="CV-Tran-Xuan-Bac-2026\.pdf"\s+onclick="downloadPdf\(event\)">Download CV PDF<\/a>/,
  "CV page should have a cache-busted PDF download link",
);
assert.match(
  cvHtml,
  /<p class="headline">AI ENGINEER \| DATA SCIENCE<\/p>/,
  "Default CV should target AI Engineer and Data Science",
);
assert.match(
  cvHtml,
  /Seeking to apply my academic knowledge to real business processes and projects while strengthening my skills in software development, databases, and systems analysis\.\s+Aiming to contribute effectively to company projects and grow into a professional with strong technical expertise\./,
  "CV career objective should use the professional development summary",
);
assert.match(
  cvHtml,
  /<div><strong>AI \/ Computer Vision:<\/strong><\/div>\s+<div>PyTorch, Diffusers/,
  "CV skills should list the AI / computer vision stack",
);
assert.match(
  cvHtml,
  /<div><strong>Data &amp; ML:<\/strong><\/div>\s+<div>pandas, scikit-learn/,
  "CV skills should list the data and ML stack",
);
const projectTitles = [...cvHtml.matchAll(/<div class="item-title">\s+<span>([^<]+)<\/span>/g)].map((m) => m[1]);
assert.ok(projectTitles.findIndex((t) => t.startsWith("WeatherGen")) >= 0, "CV should include WeatherGen");
assert.ok(
  projectTitles.findIndex((t) => t.startsWith("WeatherGen")) < projectTitles.findIndex((t) => t.startsWith("WebBanHangOnline")),
  "WeatherGen should come before the .NET projects",
);
assert.match(
  cvHtml,
  /WebBanHangOnline - Fashion E-commerce Website \| Personal Project/,
  "CV WebBanHangOnline project title should use English",
);
assert.doesNotMatch(
  cvHtml,
  /Mục tiêu nghề nghiệp|Học vấn|Kỹ năng chuyên môn|Dự án cá nhân|Đồ án|Phát triển|Triển khai|Chương trình/,
  "Online CV should not contain Vietnamese text",
);
assert.doesNotMatch(
  cvHtml,
  /API Testing Intern/,
  "Default CV should not target API Testing as a job",
);
assert.match(
  indexHtml,
  /AI Engineer \| Data Science/,
  "Portfolio metadata should target AI Engineer and Data Science",
);
assert.match(
  enMessages + viMessages,
  /AI ENGINEER \| DATA SCIENCE/,
  "Portfolio hero title should target AI Engineer and Data Science",
);
assert.doesNotMatch(
  cvHtml,
  /<h2>Career Fit<\/h2>/,
  "CV page should not include the Career Fit section",
);
assert.doesNotMatch(
  cvHtml,
  /Can support ASP\.NET Core MVC\/Web API features/,
  "CV page should not include the removed Backend .NET career fit copy",
);
assert.doesNotMatch(
  cvHtml,
  /translating business logic into backend implementation notes/,
  "CV page should not include the removed System Analyst career fit copy",
);
assert.match(
  cvHtml,
  /function downloadPdf\(event\)/,
  "CV page should force the PDF download instead of relying on the browser PDF viewer",
);
assert.match(
  cvHtml,
  /<button type="button" onclick="window\.print\(\)">Print CV<\/button>/,
  "Print action should remain available as a button",
);

console.log("All CV tests passed successfully!");
