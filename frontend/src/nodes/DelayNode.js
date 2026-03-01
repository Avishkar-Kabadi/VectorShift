import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id }) => (
    <BaseNode
        id={id}
        title="Delay"
        inputs={["input"]}
        outputs={["output"]}
    >
        <span>Waits before passing</span>
    </BaseNode>
);