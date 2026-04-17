// app/posts/[id]/page.js
export default function PostDetails({ params }) {
  return <div>Post ID: {params.id}</div>;
}