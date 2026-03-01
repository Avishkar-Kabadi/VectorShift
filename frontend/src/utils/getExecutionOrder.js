export const getExecutionOrder = (graph) => {
  const inDegree = {};
  const adjList = {};

  Object.values(graph).forEach(node => {
    inDegree[node.id] = 0;
    adjList[node.id] = [];
  });

  Object.values(graph).forEach(node => {
    node.outputs.forEach(edge => {
      adjList[node.id].push(edge.to);
      inDegree[edge.to]++;
    });
  });

  const queue = [];
  const order = [];

  Object.keys(inDegree).forEach(id => {
    if (inDegree[id] === 0) queue.push(id);
  });

  while (queue.length) {
    const current = queue.shift();
    order.push(current);

    adjList[current].forEach(neighbour => {
      inDegree[neighbour]--;
      if (inDegree[neighbour] === 0) {
        queue.push(neighbour);
      }
    });
  }

  return order;
};