from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from collections import deque

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    class Config:
        extra = "ignore"


class Edge(BaseModel):
    source: str
    target: str


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]



@app.get("/")
def health():
    return {"status": "API running"}



@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: Pipeline):

    nodes = pipeline.nodes
    edges = pipeline.edges

    node_ids = [n.id for n in nodes]
    if len(node_ids) != len(set(node_ids)):
        raise HTTPException(
            status_code=400,
            detail="Duplicate node IDs detected"
        )

    adj = {node.id: [] for node in nodes}
    in_degree = {node.id: 0 for node in nodes}

    for e in edges:
        if e.source not in adj or e.target not in adj:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid edge: {e.source} -> {e.target}"
            )

        adj[e.source].append(e.target)
        in_degree[e.target] += 1

    queue = deque([n for n in in_degree if in_degree[n] == 0])

    visited = 0

    while queue:
        u = queue.popleft()
        visited += 1

        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)

    is_dag = visited == len(nodes)

    cycle_nodes = []
    if not is_dag:
        cycle_nodes = [n for n in in_degree if in_degree[n] > 0]

    return {
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "is_dag": is_dag,
        "cycle_nodes": cycle_nodes
    }