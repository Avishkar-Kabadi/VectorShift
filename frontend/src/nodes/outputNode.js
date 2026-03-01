import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id, data }) => {

  const [currName, setCurrName] =
    useState(data?.outputName || "output");

  return (
    <BaseNode
      id={id}
      title="Output"
      inputs={["value"]}
    >
      <input
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
    </BaseNode>
  );
};