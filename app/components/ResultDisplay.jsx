export default function ResultDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="result">
      <h2>Improved Code</h2>
      <pre>{result}</pre>
    </div>
  );
}
