// src/middleware/logger.js
export async function Log(stack, level, pkg, message) {
  try {
    await fetch("http://localhost:8000/log", {   // replace with given test server endpoint
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch (err) {
    console.error("Logging middleware failed:", err);
  }
}
