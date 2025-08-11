// lightweight client wrapper to use the same local logging package
import { sendLog } from "logging-middleware";

// set token from env injected at build/run stage if needed. For running locally, set EVAL_ACCESS_TOKEN in the environment.
export async function uiLog(level: "info" | "warn" | "error", pkg: string, msg: string) {
  try {
    await sendLog("frontend", level as any, pkg, msg);
  } catch (e) {
    console.warn("uiLog failed", e);
  }
}
