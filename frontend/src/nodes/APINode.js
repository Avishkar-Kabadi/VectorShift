import { BaseNode } from "./BaseNode";

export const APINode = ({ id }) => (
    <BaseNode
        id={id}
        title="API"
        inputs={["request"]}
        outputs={["response"]}
    >
        <span>Calls API</span>
    </BaseNode>
);