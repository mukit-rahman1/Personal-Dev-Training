import { NextResponse } from "next/server";

const HF_API_KEY = process.env.HF_API_KEY;
const MODEL_ID = "google/flan-t5-large";

export async function POST(req) {
  const { code } = await req.json();

  const prompt = `
You're a funny expert coder. Review this Python code, suggest improvements, and add a sarcastic roast at the end.

Code:
${code}

Review:
`;

  const response = await fetch(`https://api-inference.huggingface.co/models/${MODEL_ID}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  const data = await response.json();
  const feedback = data?.[0]?.generated_text || 'Something went wrong.';

  return NextResponse.json({ feedback });
}
