import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const InputNode = ({ id, data }) => {

  const updateNodeField =
    useStore(state => state.updateNodeField);

  const [currName, setCurrName] =
    useState(
      data?.value ||
      id.replace("customInput-", "input_")
    );

  const [inputType, setInputType] =
    useState(data?.inputType || "Text");


  const handleValueChange = (e) => {
    const value = e.target.value;

    setCurrName(value);

    updateNodeField(id, "value", value);
  };

  const handleTypeChange = (e) => {
    const type = e.target.value;

    setInputType(type);

    updateNodeField(id, "inputType", type);
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      outputs={["value"]}
    >
      <label>
        Value:
        <input
          type="text"
          value={currName}
          onChange={handleValueChange}
        />
      </label>

      <label>
        Type:
        <select
          value={inputType}
          onChange={handleTypeChange}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};