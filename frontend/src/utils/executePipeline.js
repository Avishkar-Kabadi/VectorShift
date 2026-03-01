import { NODE_EXECUTORS } from "./excecuters.js/nodeExecutors.js";


export const executePipeline = async (pipeline, order) => {
    const results = {};

    for (const nodeId of order) {
        const node = pipeline[nodeId];

        const executor = NODE_EXECUTORS[node.type];

        if (!executor)
            throw new Error(`Missing executor`);

        results[nodeId] =
            await executor(node, results);
    }

    return results;
};