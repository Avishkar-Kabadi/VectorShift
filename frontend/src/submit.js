import { useStore } from "./store";
import { buildPipelineGraph } from "./utils/pipelineBuilder";
import { validatePipeline } from "./utils/validatePipeline";
import { getExecutionOrder } from "./utils/getExecutionOrder";
import { executePipeline } from "./utils/executePipeline"


export const SubmitButton = () => {

    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = () => {
        const pipeline = buildPipelineGraph(nodes, edges);

        console.log("PIPELINE:", pipeline);
        if (!validatePipeline(pipeline)) {
            console.error("Invalid pipeline");
            return;
        }
        const executionOrder = getExecutionOrder(pipeline);
        executePipeline(pipeline, executionOrder);

        // console.log(executionOrder);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button onClick={handleSubmit}>
                Submit Pipeline
            </button>
        </div>
    );
};