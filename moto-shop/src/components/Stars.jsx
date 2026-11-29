export default function Stars({ value, reviews }) {
  return (
    <span className="stars" aria-label={`Rated ${value} out of 5`}>
      <span aria-hidden="true">{'★'.repeat(Math.round(value))}{'☆'.repeat(5 - Math.round(value))}</span>
      <b>{value.toFixed(1)}</b>{reviews != null && <small>({reviews})</small>}
    </span>
  );
}
