import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";

export default function Home() {
  const markup = readFileSync(join(process.cwd(), "components", "portfolio-v4.html"), "utf8");
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src={base + "/app.js"} strategy="afterInteractive" />
    </>
  );
}
