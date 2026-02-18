export default function CodeInput({ code, setCode }) {
  return (
    <textarea
      className="textarea"
      placeholder="Paste your code here..."
      value={code}
      onChange={(e) => setCode(e.target.value)}
      rows={10}
    />
  );
}
