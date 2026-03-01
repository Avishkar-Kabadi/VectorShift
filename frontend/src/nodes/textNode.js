import { useState, useMemo } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  // 1. Dynamic Variable Extraction
  // This regex looks for anything inside {{ }}
  const variableNames = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]); // match[1] is the variable name inside the braces
    }
    // De-duplicate variables so we don't create two handles for the same name
    return [...new Set(matches)];
  }, [currText]);

  return (
    <BaseNode
      id={id}
      title="Text"
      // 2. Pass the extracted variables as inputs to create handles
      inputs={variableNames}
      outputs={["output"]}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontSize: '12px', color: '#64748b' }}>Text</label>
        <textarea
          className="nodrag" 
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{
            marginTop: '4px',
            width: '100%',
            height: `${Math.max(40, currText.split('\n').length * 20)}px`,
            minHeight: '40px',
            border: '1px solid #cbd5e1',
            borderRadius: '4px',
            padding: '4px',
            resize: 'none', 
            overflow: 'hidden'
          }}
        />
      </div>
    </BaseNode>
  );
};