import fs from "fs"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const config = await loadQuartzConfig()

// Question bank mode for Practice Questions pages (qbank.js / qbank.css, kept next to this file)
const read = (f: string) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "")
const qbankJs = read("./qbank.js")
const qbankCss = read("./qbank.css")
if (qbankJs) {
  config.plugins.transformers.push({
    name: "QuestionBank",
    externalResources: () => ({
      js: [{ script: qbankJs, loadTime: "afterDOMReady", contentType: "inline" }],
      css: qbankCss ? [{ content: qbankCss, inline: true }] : [],
    }),
  } as any)
}

export default config
export const layout = await loadQuartzLayout()
