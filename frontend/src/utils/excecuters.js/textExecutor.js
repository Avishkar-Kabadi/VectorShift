export const textExecutor = (node, results) => {
    const input =
        results[Object.values(node.inputs)[0]?.from];

    return String(input).toUpperCase();
};