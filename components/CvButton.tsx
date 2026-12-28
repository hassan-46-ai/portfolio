import { existsSync } from "node:fs";
import { join } from "node:path";
import { Download } from "lucide-react";
const file = "documents/Mohamed-Hassan-CV.pdf";
export default function CvButton() {
  return existsSync(join(process.cwd(), "public", file))
    ? <a className="btn ghost" href={`/${file}`} download><Download size={16} />Download CV</a>
    : <span className="btn ghost cursor-not-allowed opacity-50">CV coming soon</span>;
}
