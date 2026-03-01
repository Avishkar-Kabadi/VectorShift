// toolbar.js

import { DraggableNode } from './draggableNode';


export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{
                marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', lexWrap: 'wrap', gap: '20px', padding: "12px",
                borderBottom: "1px solid #e5e7eb",
                background: "#f8fafc"
            }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='delay' label='Delay' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='logger' label='Logger' />
                <DraggableNode type='api' label='API' />
            </div>
        </div>
    );
};
