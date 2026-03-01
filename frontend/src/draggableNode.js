// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => {
        event.target.style.cursor = 'grabbing';
        event.currentTarget.style.opacity = "0.6";
      }
      }

      style={{
        cursor: "grab",
        minWidth: "90px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        borderRadius: "10px",
        background: "#1e293b",
        color: "#fff",
        fontWeight: 500,
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        transition: "all 0.2s ease"
      }}

      draggable
      onMouseEnter={(e) =>
        e.currentTarget.style.transform = "translateY(-2px)"
      }

      onMouseLeave={(e) =>
        e.currentTarget.style.transform = "translateY(0px)"
      }
    >
      <span style={{ color: '#fff' }}>{label}</span>
    </div >
  );
};
