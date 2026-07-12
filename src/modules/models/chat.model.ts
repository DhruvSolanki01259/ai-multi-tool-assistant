import { loadEnv } from "@/library/utils/load.env";
import { ChatGroq } from "@langchain/groq";

export const getChatModel = new ChatGroq({
  model: loadEnv.GroqModel!,
  apiKey: loadEnv.GroqApiKey,
  temperature: 0.2,
});
