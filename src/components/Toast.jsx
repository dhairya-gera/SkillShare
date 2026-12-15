export default function Toast({ message, type }) {
  return (
    <div className="toast-region">
      <div aria-live="polite" aria-atomic="true">
        {type === "success" && <p className="toast toast-success">{message}</p>}
      </div>
      <div aria-live="assertive" aria-atomic="true">
        {type === "error" && <p className="toast toast-error">{message}</p>}
      </div>
    </div>
  );
}
