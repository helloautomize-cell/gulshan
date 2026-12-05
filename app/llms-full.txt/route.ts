import { llmsFull, plainTextResponse } from "@/lib/seo/llms";

export function GET() {
  return plainTextResponse(llmsFull());
}
