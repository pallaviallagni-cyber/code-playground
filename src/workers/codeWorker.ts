
interface WorkerResponse {
  success: boolean;
  result: string;
}

self.onmessage = (event: MessageEvent<string>) => {
  const logs: string[] = [];

  try {
    const userCode = event.data;

    if (typeof userCode !== "string") {
      throw new Error("Invalid JavaScript code.");
    }

    const executeCode = new Function(
      "console",
      `
        "use strict";
        ${userCode}
      `
    );

    const result = executeCode({
      log: (...values: unknown[]) => {
        logs.push(
          values.map(value =>
            typeof value === "string"
              ? value
              : String(value)
          ).join(" ")
        );
      },

      error: (...values: unknown[]) => {
        logs.push(
          "ERROR: " + values.map(String).join(" ")
        );
      },

      warn: (...values: unknown[]) => {
        logs.push(
          "WARNING: " + values.map(String).join(" ")
        );
      }
    });

    if (result !== undefined) {
      logs.push(String(result));
    }

    const response: WorkerResponse = {
      success: true,
      result: logs.length
        ? logs.join("\n")
        : "Code executed successfully."
    };

    self.postMessage(response);

  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : String(error);

    logs.push("ERROR: " + errorMessage);

    const response: WorkerResponse = {
      success: false,
      result: logs.join("\n")
    };

    self.postMessage(response);
  }
};

export {};
