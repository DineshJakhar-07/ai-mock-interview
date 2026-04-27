"use client";

import { createFeedback } from "@/lib/actions/general.action";

export default function TestFeedbackButton() {
  const handleTest = async () => {
    console.log("🚀 TESTING FEEDBACK");

    const res = await createFeedback({
      interviewId: "test123",
      userId: "testUser",
      transcript: [
        { role: "assistant", content: "Why do you like Node.js?" },
        { role: "user", content: "Because it is fast and scalable." },
        { role: "assistant", content: "Explain event loop." },
        { role: "user", content: "It handles async operations efficiently." },
      ],
    });

    console.log("🔥 RESULT:", res);
  };

  return (
    <button
      onClick={handleTest}
      style={{
        padding: "10px 20px",
        background: "green",
        color: "white",
      }}
    >
      Test Feedback
    </button>
  );
}