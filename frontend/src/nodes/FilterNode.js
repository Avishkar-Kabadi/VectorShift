import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id }) => (
    <BaseNode
        id={id}
        title="Filter"
        inputs={["data"]}
        outputs={["filtered"]}
    >
        <span>Filters data</span>
    </BaseNode>
);