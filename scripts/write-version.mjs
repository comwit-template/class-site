import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createAppVersion } from "./app-version.mjs";

const publicDir = new URL("../public/", import.meta.url);
const version = createAppVersion();
mkdirSync(publicDir, { recursive: true });
// 스토리북은 파일이 있기만 하면 된다. 이미 빌드한 앱의 버전을 바꾸면 열린 화면이 새로 고쳐진다.
if (process.argv.includes("--if-missing") && existsSync(new URL("version.json", publicDir)))
  process.exit(0);
writeFileSync(new URL("version.json", publicDir), `${JSON.stringify({ version }, null, 2)}\n`);
console.log(`wrote public/version.json (${version})`);
