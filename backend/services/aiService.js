const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function summarizeNotes(notes) {
  const response = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a study note summariser. Be concise.",
          },
          {
            role: "user",
            content: `Summarise these notes:\n\n${notes}`,
          },
        ],
      }),
    }
  );

  const data = await response.json();

  return data.choices[0].message.content;
}