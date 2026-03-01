import { BaseNode } from "./BaseNode";

export const LoggerNode = ({ id }) => (
    <BaseNode
        id={id}
        title="Logger"
        inputs={["input"]}
    >
        <span>Logs data</span>
    </BaseNode>
);