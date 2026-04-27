import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export async function testGemini() {
  try {
    const { text } = await generateText({
      model: google("gemini-2.0-flash-001"),
      prompt: "Say hello in one line",
    });

    console.log("✅ GEMINI WORKING:", text);
  } catch (err) {
    console.error("❌ GEMINI ERROR:", err);
  }
}

// import { generateText } from "ai";
// import { google } from "@ai-sdk/google";

// export async function testGemini() {
//   try {
//     console.log("🚀 Testing Gemini API...");

//     const { text } = await generateText({
//       model: google("gemini-1.5-flash"), // 👈 use this (cheaper & safer)
//       prompt: "Say hello in one short sentence",
//     });

//     console.log("✅ GEMINI WORKING:", text);
//   } catch (err: any) {
//     console.error("❌ GEMINI ERROR:", err);
//   }
// }