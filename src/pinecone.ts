
import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from "dotenv";
import { PineconeEmbeddings, PineconeStore} from "@langchain/pinecone"

dotenv.config();

const indexName = process.env.PINECONE_INDEX;
const apiKey = process.env.PINECONE_API_KEY;

if (!indexName || !apiKey) {
  throw new Error("Missing Pinecone environment variables");
}


export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large"
})

const pc = new Pinecone({ apiKey });

export const pineconeIndex = pc.index(indexName)

export const namespace = "novabyte-policy";

export const getVectorStore = async () => {
    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {pineconeIndex, namespace})

    return vectorStore
}


