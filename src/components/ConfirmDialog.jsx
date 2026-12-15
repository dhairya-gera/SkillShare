import { useEffect, useRef } from "react";

export default function ConfirmDialog({ onClose, onConfirm }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="confirm-dialog"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2 id="confirm-title">Cancel this request?</h2>
      <p id="confirm-description">Your credits will be adjusted.</p>
      <div className="actions">
        <button className="btn-border" onClick={onClose} autoFocus>
          Keep request
        </button>
        <button className="btn" onClick={onConfirm}>
          Cancel request
        </button>
      </div>
    </dialog>
  );
}
