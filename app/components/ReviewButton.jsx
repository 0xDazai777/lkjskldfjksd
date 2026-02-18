export default function ReviewButton({ loading, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {loading ? "Reviewing..." : "Review Code"}
    </button>
  );
}
