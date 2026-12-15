import { getllmResponse } from "./src/llm";


let prompt = "How is the whether";

let response = await getllmResponse(prompt);
console.log(response)