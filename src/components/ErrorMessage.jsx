export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-message error-state">
      <span className="state-icon">!</span>
      <h2>We couldn't load the store</h2>
      <p>{message}</p>
      {onRetry && <button className="button button-dark" onClick={onRetry}>Try again</button>}
    </div>
  );
}