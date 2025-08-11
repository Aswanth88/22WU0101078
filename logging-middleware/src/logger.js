import axios from "axios";
export async function sendLog(stack, level, pkg, message) {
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
        const res = await axios.post("http://20.244.56.144/evaluation-service/logs", payload, { headers: { Authorization: `Bearer ${token}` } });
        // keep minimal console logs -- useful for debugging during development
        if (res?.data) {
            console.log("Log posted:", res.data);
        }
    }
    catch (err) {
        console.error("Failed to post log:", err?.response?.data || err.message);
    }
}
//# sourceMappingURL=logger.js.map