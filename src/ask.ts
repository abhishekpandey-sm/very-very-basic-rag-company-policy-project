import { getllmResponse }  from "./llm.ts";
import { getVectorStore } from "./pinecone.ts"

const question = "Tell me about the working hours and salary given by NovaByte company to its employees";

let vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 8);

const context = result
    .map(doc => doc.pageContent)
    .join("\n\n");


const prompt = `
You are an AI assistant answering questions about NovaByte's
employee policy handbook.

Instructions:
- Answer using ONLY the provided context.
- Answer all parts of the question.
- If some information is available, answer that part.
- If some information is missing, clearly mention which part
  is not available.
- Do not invent salary figures, working hours, or policies.

Context:
${context}

Question:
${question}

Answer:
`;

const response = await getllmResponse(prompt);

console.log("\n--- FINAL ANSWER ---");
console.log(response);