// Runs `next dev` against the freelance site's content instead of the
// portfolio's. Values already in the environment win over .env.local, so the
// ones loaded here replace the portfolio settings.
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
process.loadEnvFile(path.join(root, ".env.freelance.local"));

// The token in .env.local only works for the portfolio project.
process.env.SANITY_API_TOKEN = "";
process.env.SANITY_PREVIEW_DRAFTS = "";

const next = fileURLToPath(import.meta.resolve("next/dist/bin/next"));
spawn(process.execPath, [next, "dev", ...process.argv.slice(2)], {
  cwd: root,
  stdio: "inherit",
}).on("exit", (code) => process.exit(code ?? 0));
