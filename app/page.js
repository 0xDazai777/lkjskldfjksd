"use client";

import { useState } from "react";
import CodeInput from "./components/CodeInput";
import ReviewButton from "./components/ReviewButton";
import ResultDisplay from "./components/ResultDisplay";

export default function Home() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReview = async () => {
    if (!code) return;

    setLoading(true);
    setResult("");

    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code })
    });

    const data = await res.json();
    if (data.improvedCode) {
    setResult(data.improvedCode);
    } else if (data.error) {
    setResult(
        typeof data.error === "string"
        ? data.error
        : JSON.stringify(data.error, null, 2)
    );
    }

    setLoading(false);
  };

  return (
    <main className="container">
      <h1>Gen AI Code Review & Optimizer</h1>

      <CodeInput code={code} setCode={setCode} />

      <ReviewButton loading={loading} onClick={handleReview} />

      <ResultDisplay result={result} />
    </main>
  );
}
