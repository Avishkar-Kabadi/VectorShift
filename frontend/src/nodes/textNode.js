// frontend/src/nodes/textNode.js
import { useState, useMemo, useEffect, useRef } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textAreaRef = useRef(null);

  const variableNames = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = new Set();
    let match;
    while ((match = regex.exec(currText)) !== null) {
      matches.add(match[1]);
    }
    return Array.from(matches);
  }, [currText]);


  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
      textAreaRef.current.style.width = 'auto';
      textAreaRef.current.style.width = Math.max(150, textAreaRef.current.scrollWidth) + 'px';
    }
  }, [currText]);

  return (
    <BaseNode id={id} title="Text" inputs={variableNames} outputs={["output"]}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <textarea
          ref={textAreaRef}
          className="nodrag"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Enter variables like {{name}}..."
          style={{
            width: '100%',
            minHeight: '40px',
            padding: '8px',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            fontSize: '12px',
            lineHeight: '1.5',
            color: '#334155',
            backgroundColor: '#ffffff',
            resize: 'none',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => e.target.style.borderColor = '#6366f1'}
          onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
        />
      </div>
    </BaseNode>
  );
};