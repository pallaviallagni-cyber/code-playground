
import { useEffect, useRef } from "react";
import { Trash2, Terminal } from "lucide-react";

interface ConsolePanelProps {
  output: string;
  isError: boolean;
  onClear: () => void;
}

function ConsolePanel({
  output,
  onClear
}: ConsolePanelProps) {

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = output
    ? output.split("\n")
    : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [output]);

  return (
    <div className="console-panel">
      <div className="console-header">
        <div className="console-title">
          <Terminal size={16} />
          <span>Console Output</span>
        </div>

        <button
          className="clear-console-button"
          onClick={onClear}
          title="Clear console"
        >
          <Trash2 size={15} />
          Clear
        </button>
      </div>

      <div className="console-messages">
        {messages.length === 0 ? (
          <p className="empty-console">
            Your output will appear here...
          </p>
        ) : (
          messages.map((message, index) => {
            let className = "console-log";

            if (message.startsWith("ERROR:")) {
              className = "console-error";
            } else if (message.startsWith("WARNING:")) {
              className = "console-warning";
            }

            return (
              <div key={index} className={className}>
                {message}
              </div>
            );
          })
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default ConsolePanel;
