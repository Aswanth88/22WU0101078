import axios from "axios";

export type StackName = "backend" | "frontend";
export type LevelName = "debug" | "info" | "warn" | "error" | "fatal";


export async function sendLog(
  stack: StackName,
  level: LevelName,
  pkg: string,
  message: string
) {
  const token = process.env.EVAL_ACCESS_TOKEN;
  if (!token) {
    console.warn("EVAL_ACCESS_TOKEN not set - skipping sending log");
    return;
  }

  try {
    const payload = {
      stack,
      level,
      package: pkg,
      message,
    };
    const res = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    
    if (res?.data) {
      console.log("Log posted:", res.data);
    }
  } catch (err: any) {
    console.error("Failed to post log:", err?.response?.data || err.message);
  }
}
