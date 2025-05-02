import { NextResponse } from "next/server";

export async function POST(req) {
  const { code } = await req.json();

  const prompt = `
You're a funny expert coder. Review this Python code, suggest improvements, and add a sarcastic roast at the end.

Code:
${code}

Review:
`;

const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
    body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          {
            role: 'system',
            content: 'You are a sarcastic, witty AI code reviewer. You give smart suggestions followed by a roast.',
          },
          {
            role: 'user',
            content: `Review this Python code and roast it:\n\n${code}`,
          },
        ],
        temperature: 0.8,
      })
      
  });

  const data = await response.json();
  console.log(data);
  const feedback = data.choices?.[0]?.message?.content || 'Something went wrong.';

  return NextResponse.json({ feedback });
}
