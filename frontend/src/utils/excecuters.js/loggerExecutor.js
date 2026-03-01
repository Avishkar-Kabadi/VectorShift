export const loggerExecutor = (node, results) => {
    const value =
        results[Object.values(node.inputs)[0]?.from];

    console.log("LOG:", value);

    return value;
};