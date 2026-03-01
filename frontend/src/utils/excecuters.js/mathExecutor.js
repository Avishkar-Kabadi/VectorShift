export const mathExecutor = (node, results) => {
    const values = Object.values(node.inputs)
        .map(i => Number(results[i.from] ?? 0));

    return values.reduce((a, b) => a + b, 0);
};