import { Handle, Position } from "reactflow";

export const BaseNode = ({ id, title, inputs = [], outputs = [], children }) => {
    return (
        <div style={{
            minWidth: '200px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            transition: 'all 0.2s ease',
            overflow: 'hidden', // Ensures header stays within rounded corners
            fontFamily: 'Inter, system-ui, sans-serif'
        }}>
            {/* Target Handles (Inputs) */}
            {inputs.map((handle, index) => (
                <Handle
                    key={`${id}-input-${handle}`}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${handle}`}
                    style={{
                        top: `${(index + 1) * (100 / (inputs.length + 1))}%`,
                        background: '#6366f1', // Indigo
                        border: '2px solid #ffffff',
                        width: '8px',
                        height: '8px'
                    }}
                />
            ))}

            {/* Node Header */}
            <div style={{
                background: '#f8fafc',
                padding: '10px 14px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '13px' }}>
                    {title}
                </span>
            </div>

            {/* Node Content */}
            <div style={{ padding: '14px', fontSize: '13px', color: '#475569' }}>
                {children}
            </div>

            {/* Source Handles (Outputs) */}
            {outputs.map((handle, index) => (
                <Handle
                    key={`${id}-output-${handle}`}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${handle}`}
                    style={{
                        top: `${(index + 1) * (100 / (outputs.length + 1))}%`,
                        background: '#10b981', // Emerald
                        border: '2px solid #ffffff',
                        width: '8px',
                        height: '8px'
                    }}
                />
            ))}
        </div>
    );
};