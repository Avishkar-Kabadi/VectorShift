export const buildPipelineGraph = (nodes, edges) => {

    const graph = {};

    nodes.forEach(node => {
        graph[node.id] = {
            id: node.id,
            type: node.type,
            data: node.data || {},   
            inputs: {},
            outputs: []
        };
    });

    edges.forEach(edge => {

        // ✅ use FULL handle id
        const targetHandle = edge.targetHandle;

        graph[edge.target].inputs[targetHandle] = {
            from: edge.source,
            sourceHandle: edge.sourceHandle
        };

        graph[edge.source].outputs.push({
            to: edge.target,
            handle: edge.sourceHandle
        });
    });

    return graph;
};