import { Handle, Position } from "reactflow";


export const BaseNode = ({
    id,
    title,
    inputs = [],
    outputs = [],
    children
}) => {


    return (
        <div style={{
            width: 220,
            minHeight: 100,
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            padding: "12px",
            fontSize: "14px"
        }}>

            {inputs.map((handle, index) => (
                <Handle
                    key={handle}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${handle}`}
                    style={{
                        top: 60 + index * 20,
                        background: "#6366f1",
                        width: 10,
                        height: 10
                    }}
                />
            )
            )}




            <div
                style={{
                    fontWeight: 600,
                    marginBottom: 8,
                    borderBottom: "1px solid #f1f5f9",
                    paddingBottom: 4
                }}
            >
                {title}
            </div>

            <div style={{ marginTop: 6 }}>
                {children}
            </div>

            {outputs.map((handle, index) => (
                <Handle
                    style={{
                        top: 60 + index * 20,
                        background: "#10b981",
                        width: 10,
                        height: 10
                    }}
                    key={handle}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${handle}`}

                />
            )
            )}
        </div >
    );
};