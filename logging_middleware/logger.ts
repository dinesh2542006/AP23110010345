/// <reference types="node" />
export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";
export type LogPackage = "api" | "component" | "hook" | "page" | "state" | "style";
export type LogStack = "frontend";

// Dummy token placeholder. In a real app, this might come from an env var or context.
const LOGGING_API_URL = "http://20.207.122.201/evaluation-service/logs";
const hasProcess = typeof process !== 'undefined' && process.env;
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkaW5lc2h2YXJtYV91cHBhbGFwYXRpQHNybWFwLmVkdS5pbiIsImV4cCI6MTc3NzcwNDk0NCwiaWF0IjoxNzc3NzA0MDQ0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNWFkZGEwOTAtNTlhMC00NGMyLWJmNDAtMDk5ZGEyM2RlZDcwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidXBwYWxhcGF0aSBkaW5lc2ggdmFybWEiLCJzdWIiOiIxMjgzMjM1Yi0xODMzLTQ5NTktODI1Mi03NDFmYTFmMTA1OWMifSwiZW1haWwiOiJkaW5lc2h2YXJtYV91cHBhbGFwYXRpQHNybWFwLmVkdS5pbiIsIm5hbWUiOiJ1cHBhbGFwYXRpIGRpbmVzaCB2YXJtYSIsInJvbGxObyI6ImFwMjMxMTAwMTAzNDUiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIxMjgzMjM1Yi0xODMzLTQ5NTktODI1Mi03NDFmYTFmMTA1OWMiLCJjbGllbnRTZWNyZXQiOiJxQm5TV0JjSFBRVEh6TmtmIn0.RU5MMIDI4ufJUNfpbxBLaqDCzK7wzTSndt43hc56lCo';
const isDev = hasProcess ? process.env.NODE_ENV !== "production" : true;

/**
 * Reusable Logging function
 * @param stack The stack where the log originated, constrained to "frontend"
 * @param level Log level: debug | info | warn | error | fatal
 * @param pkg The package/area: api | component | hook | page | state | style
 * @param message The actual log message
 */
export const Log = async (
  stack: LogStack,
  level: LogLevel,
  pkg: LogPackage,
  message: string
): Promise<void> => {
  const payload = {
    stack,
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    const response = await fetch(LOGGING_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${BEARER_TOKEN}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`Failed to send log to evaluation service. Status: ${response.status}`);
    } else {
      // Also log locally for debugging purposes during development
      if (isDev) {
        console.log(`[${level.toUpperCase()}] [${pkg}] ${message}`);
      }
    }
  } catch (error) {
    console.error("Error sending log:", error);
  }
};
