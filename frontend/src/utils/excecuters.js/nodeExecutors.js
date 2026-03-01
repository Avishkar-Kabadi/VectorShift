import { inputExecutor } from "./inputExecutor.js";
import { mathExecutor } from "./mathExecutor.js";
import { textExecutor } from "./textExecutor.js";
import { filterExecutor } from "./filterExecutor.js";
import { delayExecutor } from "./delayExecutor.js";
import { apiExecutor } from "./apiExecutor.js";
import { llmExecutor } from "./llmExecutor.js";
import { loggerExecutor } from "./loggerExecutor.js";
import { outputExecutor } from "./outputExecutor.js";



export const NODE_EXECUTORS = {
    customInput: inputExecutor,
    math: mathExecutor,
    text: textExecutor,
    filter: filterExecutor,
    delay: delayExecutor,
    api: apiExecutor,
    llm: llmExecutor,
    logger: loggerExecutor,
    customOutput: outputExecutor
};