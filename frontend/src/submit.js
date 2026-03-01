import { useReactFlow } from "reactflow";
import { ToastContainer, toast } from 'react-toastify';



export const SubmitButton = () => {

    const { getNodes, getEdges } = useReactFlow();

    const handleSubmit = async () => {
        try {

            const nodes = getNodes();
            const edges = getEdges();

            if (nodes.length === 0 || edges.length === 0) {
                toast.info("Pipeline is empty");
                return;
            }

            const formattedNodes = nodes.map(n => ({
                id: n.id,
            }));

            const formattedEdges = edges.map(e => ({
                source: e.source,
                target: e.target,
            }));

            const response = await fetch(
                "http://localhost:8000/pipelines/parse",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        nodes: formattedNodes,
                        edges: formattedEdges,
                    }),
                }
            );

            const data = await response.json();

            toast.info(`Pipeline analysis successful :                     
                 Nodes: ${data.num_nodes},
                 Edges: ${data.num_edges},
                 Is DAG: ${data.is_dag}`
            )


        } catch (err) {
            console.error(err);
            alert("Pipeline analysis failed");
            toast.error(`err.detail.msg`);
        }
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '20px',
            borderTop: '1px solid #e2e8f0'
        }}>
            <button
                type="button"
                onClick={handleSubmit}
                style={{
                    backgroundColor: '#6366f1',
                    color: 'white',
                    padding: '12px 32px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)',
                    transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#4f46e5')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#6366f1')}
            >
                Submit Pipeline
            </button>
            <ToastContainer />
        </div>
    );
};