
import { useEffect, useRef, useState } from "react";
import * as Babel from "@babel/standalone";
import "./App.css";

import {
  Code2,
  Play,
  RotateCcw,
  Monitor,
  Terminal,
  FileText
} from "lucide-react";

import CodeEditor from "./components/CodeEditor";
import Preview from "./components/Preview";
import ConsolePanel from "./components/ConsolePanel";
import MarkdownEditor from "./components/MarkdownEditor";

// Default React code
const initialCode = `function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div style={{
      fontFamily: "Arial",
      padding: "25px"
    }}>
      <h1>Hello, React Playground!</h1>

      <p>Welcome to your first live preview.</p>

      <h2>Counter: {count}</h2>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          background: "#6366f1",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Increase Count
      </button>
    </div>
  );
}

window.__playgroundRoot =
  window.__playgroundRoot ||
  ReactDOM.createRoot(document.getElementById("root"));

window.__playgroundRoot.render(
  React.createElement(App)
);`;

// Default JavaScript code
const initialJavaScript = `const a = 10;
const b = 20;

console.log("JavaScript Playground");
console.log("Addition:", a + b);
console.log("Multiplication:", a * b);

const result = a + b;
result;`;

function App() {
  const [code, setCode] = useState(initialCode);
  const [javascriptCode, setJavascriptCode] =
    useState(initialJavaScript);

  const [output, setOutput] = useState("");
  const [isError, setIsError] = useState(false);

  const [activeTab, setActiveTab] = useState("preview");
  const [activeMode, setActiveMode] = useState("react");
  const [iframeReady, setIframeReady] = useState(false);

  const workerRef = useRef<Worker | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Initialize JavaScript Web Worker
  useEffect(() => {
    const worker = new Worker(
      new URL("./workers/codeWorker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      const response = event.data;

      setOutput(response?.result ?? "No output returned.");
      setIsError(!response?.success);
    };

    worker.onerror = (event) => {
      setOutput(event.message || "JavaScript Worker Error");
      setIsError(true);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  // Live React preview
  useEffect(() => {
    if (activeMode !== "react" || !iframeReady) return;

    if (
      !code.includes("function App") &&
      !code.includes("const App")
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        const transformed = Babel.transform(code, {
          filename: "App.tsx",
          presets: ["typescript", "react"],
          sourceType: "script"
        });

        iframeRef.current?.contentWindow?.postMessage(
          {
            type: "UPDATE_CODE",
            code: transformed.code
          },
          "*"
        );
      } catch (error) {
        setOutput(
          error instanceof Error
            ? error.message
            : String(error)
        );

        setIsError(true);
        setActiveTab("console");
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [code, iframeReady, activeMode]);

  // Run JavaScript using Web Worker
  const runJavaScript = () => {
    if (!workerRef.current) {
      setOutput("JavaScript Worker is not ready.");
      setIsError(true);
      setActiveTab("console");
      return;
    }

    setOutput("Running JavaScript...");
    setIsError(false);
    setActiveTab("console");

    workerRef.current.postMessage(javascriptCode);
  };

  // Reset editor content
  const resetCode = () => {
    setCode(initialCode);
    setJavascriptCode(initialJavaScript);
    setOutput("");
    setIsError(false);
    setActiveTab("preview");
  };

  // Clear console
  const clearConsole = () => {
    setOutput("");
    setIsError(false);
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="topbar">
        <div className="brand">
          <Code2 size={25} />
          <span>React Playground</span>
        </div>

        <div className="header-actions">
          <button
            className="reset-button"
            onClick={resetCode}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          {activeMode === "react" && (
            <button
              className="run-button"
              onClick={runJavaScript}
            >
              <Play size={16} />
              Run JavaScript
            </button>
          )}
        </div>
      </header>

      {/* Mode Switcher */}
      <div className="mode-switcher">
        <button
          className={
            activeMode === "react" ? "mode-active" : ""
          }
          onClick={() => setActiveMode("react")}
        >
          <Code2 size={16} />
          React Playground
        </button>

        <button
          className={
            activeMode === "markdown" ? "mode-active" : ""
          }
          onClick={() => setActiveMode("markdown")}
        >
          <FileText size={16} />
          Markdown Editor
        </button>
      </div>

      {/* React Playground */}
      {activeMode === "react" ? (

        <main className="workspace">

          {/* Editor Section */}
          <section className="editor-section">

            <div className="section-header">
              <Code2 size={17} />
              <span>Code Editor</span>
              <span className="file-name">
                App.tsx
              </span>
            </div>

            <CodeEditor
              code={code}
              onChange={setCode}
            />

            <div className="section-header">
              <Code2 size={17} />
              <span>JavaScript Editor</span>
              <span className="file-name">
                script.js
              </span>
            </div>

            <CodeEditor
              code={javascriptCode}
              onChange={setJavascriptCode}
            />

          </section>

          {/* Output Section */}
          <section className="right-section">

            <div className="section-header">
              <Monitor size={17} />
              <span>Output</span>
            </div>

            {/* Output Tabs */}
            <div className="tabs">

              <button
                className={
                  activeTab === "preview" ? "active" : ""
                }
                onClick={() => setActiveTab("preview")}
              >
                Preview
              </button>

              <button
                className={
                  activeTab === "console" ? "active" : ""
                }
                onClick={() => setActiveTab("console")}
              >
                <Terminal size={15} />
                Console
              </button>

            </div>

            {/* Output Content */}
            <div className="output-area">

              {activeTab === "preview" ? (

                <Preview
                  ref={iframeRef}
                  onLoad={() => setIframeReady(true)}
                />

              ) : (

                <ConsolePanel
                  output={output}
                  isError={isError}
                  onClear={clearConsole}
                />

              )}

            </div>

          </section>

        </main>

      ) : (

        /* Markdown Editor */
        <MarkdownEditor />

      )}

      {/* Footer */}
      <footer>
        React + TypeScript + Monaco Editor + Web Worker + Markdown
      </footer>

    </div>
  );
}

export default App;
