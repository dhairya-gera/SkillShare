import { memo } from "react";
import { Link } from "react-router-dom";
import { HELP_COST, HELP_REWARD } from "../data/credits";
import PostResponses from "./PostResponses";
import { useAuth } from "../context/AuthContext";

function PostCard({
  post,
  isConnected,
  isSaved,
  onConnect,
  onCancel,
  onToggleSave,
}) {
  const { user } = useAuth();
  const isOwner = post.ownerId === user?.id;
  const isOffering = post.type === "Offering Help";

  return (
    <div className="card">
      <div className="card-top">
        <div className="user">
          <div className="icon">{post.name.charAt(0)}</div>
          <div>
            <h4>{post.name}</h4>
            <span className="branch">{post.branch}</span>
          </div>
        </div>
        <div className="card-top-right">
          <button
            className="save-btn"
            aria-label={isSaved ? "Remove saved post" : "Save post"}
            aria-pressed={isSaved}
            onClick={() => onToggleSave(post.id)}
          >
            {isSaved ? "★" : "☆"}
          </button>
          <span
            className={
              post.status === "Urgent" ? "status urgent" : "status flexible"
            }
          >
            {post.status}
          </span>
        </div>
      </div>
      <div className="card-body">
        <span className={isOffering ? "tag offering" : "tag seeking"}>
          {post.type}
        </span>
        <p className="text">{post.text}</p>
        {isOwner && <PostResponses post={post} />}
        <Link to={`/posts/${post.id}`} className="details-link">
          View details →
        </Link>
      </div>
      <div className="card-bottom">
        <span className="category">Category: {post.category}</span>
        {!isOwner && (
          <div className="card-actions">
            <button
              className={isConnected ? "btn-connect done" : "btn-connect"}
              onClick={() => onConnect(post)}
              disabled={isConnected}
            >
              {isConnected
                ? isOffering
                  ? "Accepted"
                  : "Help offered"
                : isOffering
                  ? `Take Help (-${HELP_COST} 💰)`
                  : `Offer Help (+${HELP_REWARD} 💰)`}
            </button>

            {isConnected && (
              <button className="btn-red" onClick={() => onCancel(post)}>
                Cancel
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(PostCard);
