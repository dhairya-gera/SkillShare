export default function PostResponses({ post }) {
  const isOffering = post.type === "Offering Help";
  const names = post.participants.map((person) => person.name).join(", ");

  return (
    <p className="post-responses">
      <strong>{isOffering ? "Accepted by" : "Help offered by"}</strong>
      {" · "}
      {names || "No responses yet"}
    </p>
  );
}
