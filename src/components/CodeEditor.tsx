
import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  code: string;
  onChange: (value: string) => void;
}

function CodeEditor({ code, onChange }: CodeEditorProps) {
  return (
    <div className="editor-container">
      <Editor
        height="100%"
        defaultLanguage="typescript"
        language="typescript"
        theme="vs-dark"
        value={code}
        onChange={(value) => onChange(value ?? "")}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
          scrollBeyondLastLine: false,
          formatOnPaste: true,
          formatOnType: true,
          suggestOnTriggerCharacters: true,
          padding: { top: 16 }
        }}
      />
    </div>
  );
}

export default CodeEditor;
