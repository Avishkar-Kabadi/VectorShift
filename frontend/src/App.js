import { ReactFlowProvider } from "reactflow";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <ReactFlowProvider>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#f1f5f9"
        }}
      >
        <PipelineToolbar />

        <div style={{ flex: 1 }}>
          <PipelineUI />
        </div>

        <div
          style={{
            padding: "10px",
            borderTop: "1px solid #e2e8f0",
            background: "#ffffff",
            display: "flex",
            justifyContent: "center"
          }}
        >
          <SubmitButton />
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;