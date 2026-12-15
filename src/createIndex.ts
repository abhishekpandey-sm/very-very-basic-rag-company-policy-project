import dotenv from "dotenv"
dotenv.config()
import { Pinecone } from "@pinecone-database/pinecone"

const apiKey = process.env.PINECONE_API_KEY

if (!apiKey){
  throw new Error("Missing Pinecone api key");
}


const pc = new Pinecone({apiKey: apiKey})

await pc.createIndex({
    name: "company-policy",
    dimension: 1024,
    metric: "cosine",
    spec: { serverless: { cloud: "aws", region: "us-east-1" }},
    waitUntilReady: true
})

console.log("Index Created")