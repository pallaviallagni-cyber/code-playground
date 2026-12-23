
self.onmessage = (event: MessageEvent<string>) => {
  const code = event.data;

  try {
    const result = new Function(
      `"use strict"; return (function() {
        ${code}
      })();`
    )();

    self.postMessage({
      success: true,
      result: String(result ?? "Code executed successfully")
    });
  } catch (error) {
    self.postMessage({
      success: false,
      result:
        error instanceof Error
          ? error.message
          : String(error)
    });
  }
};

export {};
