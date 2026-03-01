export const delayExecutor = async (node, results) => {
    const ms = node.data?.delay || 1000;

    await new Promise(r => setTimeout(r, ms));

    return results[
        Object.values(node.inputs)[0]?.from
    ];
};