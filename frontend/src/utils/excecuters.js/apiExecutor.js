export const apiExecutor = async (node) => {
    const res = await fetch(node.data.url);
    return await res.json();
};