
import { forwardRef } from "react";

export interface PreviewProps {
  onLoad?: () => void;
}

const Preview = forwardRef<HTMLIFrameElement, PreviewProps>(
  function Preview({ onLoad }, ref) {
    const previewHTML = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              margin: 0;
              color: #1f2937;
            }

            button {
              cursor: pointer;
            }

            #error {
              color: #dc2626;
              white-space: pre-wrap;
            }
          </style>

          <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
        </head>

        <body>
          <div id="root"></div>
          <div id="error"></div>

          <script>
            window.addEventListener("error", function(event) {
              document.getElementById("error").textContent =
                event.message || "Preview error";
            });

            window.addEventListener("message", function(event) {
              if (event.data?.type !== "UPDATE_CODE") return;

              try {
                document.getElementById("error").textContent = "";

                const oldScript = document.getElementById("user-code");
                if (oldScript) oldScript.remove();

                const script = document.createElement("script");

script.id = "user-code";

script.textContent =
  "(function() {" + event.data.code + "})();";
document.body.appendChild(script);
              } catch (error) {
                document.getElementById("error").textContent =
                  String(error);
              }
            });
          </script>
        </body>
      </html>
    `;

    return (
      <div className="preview-container">
        <iframe
          ref={ref}
          title="React Live Preview"
          sandbox="allow-scripts"
          className="preview-frame"
          srcDoc={previewHTML}
          onLoad={onLoad}
        />
      </div>
    );
  }
);

Preview.displayName = "Preview";

export default Preview;
