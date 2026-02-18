import { reviewCode } from "@/lib/huggingface";

export async function POST(req) {
  try {
    const { code } = await req.json();

    const improvedCode = await reviewCode(code);

    return Response.json({ improvedCode });
  } catch (error) {
    console.error("FULL ERROR:", error.response?.data || error.message);

    return Response.json(
      { error: error.response?.data || error.message },
      { status: 500 }
    );
  }
}
