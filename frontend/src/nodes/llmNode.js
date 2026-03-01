// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={['system', 'prompt']}
      outputs={['response']}>
      <div>
        <span>This is a LLM</span>
      </div>
    </BaseNode>
  );
}
