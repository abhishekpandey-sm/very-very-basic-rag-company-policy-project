import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, pineconeIndex, namespace } from "./pinecone";

// 1. Load File

const loader = new PDFLoader("data/company-policy.pdf")
const docs = await loader.load()
console.log(docs);

// 2. Chunk Them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100
})

const chunks = await splitter.splitDocuments(docs);
console.log("chunks created", chunks)


// 3. Embeddings
//4. Store in Vector DB

await PineconeStore.fromDocuments(chunks, embeddings, { pineconeIndex, namespace })

console.log("All data stored in vector db")