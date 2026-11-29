import { copyFileSync } from "node:fs";

// GitHub Pages serves this copy for direct loads of React Router routes.
copyFileSync("dist/index.html", "dist/404.html");
console.log("Created dist/404.html for GitHub Pages route fallback.");
