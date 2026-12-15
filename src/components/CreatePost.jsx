import { useEffect, useRef, useState } from "react";
import { categories } from "../data/categories";

import { useCampus } from "../context/CampusContext";
import { validatePost } from "../utils/validation";

export default function CreatePostModal({ isOpen, onClose }) {
  const { handleCreatePost } = useCampus();
  const [text, setText] = useState("");
  const [category, setCategory] = useState(categories[1]);
  const [type, setType] = useState("Seeking Help");
  const [status, setStatus] = useState("Flexible");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const descriptionInput = useRef(null);

  useEffect(() => {
    if (isOpen) descriptionInput.current?.focus();
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  function resetForm() {
    setText("");
    setCategory(categories[1]);
    setType("Seeking Help");
    setStatus("Flexible");
    setError("");
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const post = {
      text: text,
      category: category,
      type: type,
      status: status,
    };

    const errors = validatePost(post);

    if (errors.text) {
      setError(errors.text);
      return;
    }

    post.text = text.trim();

    setIsSubmitting(true);
    const result = await handleCreatePost(post);
    setIsSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    handleClose();
  }

  return (
    <div className="overlay">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-post-title"
      >
        <div className="modal-top">
          <h3 id="create-post-title">Create a Request / Offer</h3>

          <button className="close" onClick={handleClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form" noValidate>
          <div className="input-box">
            <label htmlFor="post-description">Description / Details</label>

            <textarea
              id="post-description"
              ref={descriptionInput}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "post-description-error" : undefined}
              rows="3"
              maxLength="200"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />

            {error && (
              <p id="post-description-error" className="error" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="input-box">
            <label htmlFor="post-category">Category</label>

            <select
              id="post-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.slice(1).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="row">
            <div className="input-box">
              <label htmlFor="post-type">Post Type</label>

              <select
                id="post-type"
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option>Seeking Help</option>
                <option>Offering Help</option>
              </select>
            </div>

            <div className="input-box">
              <label htmlFor="post-status">Urgency</label>

              <select
                id="post-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option>Flexible</option>
                <option>Urgent</option>
              </select>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="btn-border" onClick={handleClose}>
              Cancel
            </button>

            <button type="submit" className="btn" disabled={isSubmitting}>
              Publish Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
