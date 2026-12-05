import { llmsBrief, plainTextResponse } from "@/lib/seo/llms";

export function GET() {
  return plainTextResponse(llmsBrief());
}
