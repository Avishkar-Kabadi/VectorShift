export const outputExecutor = (node, results) => {
    const value =
        results[Object.values(node.inputs)[0]?.from];

    console.log("Final Output:", value);

    return value;
};