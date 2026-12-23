
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Eye, Code2 } from "lucide-react";

const initialMarkdown = `# Welcome to Markdown Editor

Write your **Markdown** here!

## Features

- Headings
- **Bold text**
- *Italic text*
- Lists
- [Links](https://react.dev)

## Code Example

\`\`\`javascript
console.log("Hello Markdown!");
\`\`\`

> Markdown preview updates live!
`;

function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(initialMarkdown);

  return (
    <div className="markdown-workspace">
      <section className="markdown-editor">
        <div className="markdown-header">
          <Code2 size={17} />
          <span>Markdown Editor</span>
        </div>

        <textarea
          value={markdown}
          onChange={(event) => setMarkdown(event.target.value)}
          placeholder="Write Markdown here..."
          spellCheck={false}
        />
      </section>

      <section className="markdown-preview">
        <div className="markdown-header">
          <Eye size={17} />
          <span>Live Preview</span>
        </div>

        <div className="markdown-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdown}
          </ReactMarkdown>
        </div>
      </section>
    </div>
  );
}

export default MarkdownEditor;
