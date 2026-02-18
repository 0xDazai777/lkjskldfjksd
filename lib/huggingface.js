import axios from "axios";

console.log("HF KEY EXISTS:", !!process.env.HUGGINGFACE_API_KEY);

export async function reviewCode(code) {
  try {
    const prompt = `
You are a senior software engineer.

Review and optimize the following code:
- Improve performance
- Improve readability
- Fix bugs
- Follow best practices
- Return ONLY the improved code

Code:
${code}
`;

    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "mistralai/Mistral-7B-Instruct-v0.2",
        messages: [
          {
            role: "system",
            content:
              "You are a senior software engineer that reviews and optimizes code.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 500,
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error(
      "HF ERROR:",
      error.response?.data || error.message
    );
    throw error;
  }
}
