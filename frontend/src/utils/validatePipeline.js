export const validatePipeline = (graph) => {

    for (const node of Object.values(graph)) {

        if (
            node.type !== "customInput" &&
            Object.keys(node.inputs).length === 0
        ) {
            console.warn(`${node.id} has no inputs`);
            return false;
        }
    }

    return true;
};