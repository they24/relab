import { Link } from "react-router-dom";

export default function Home() {
  const posts = [
    {
      id: 1,
      title: "React Introduction",
      content:
        "React is a JavaScript library used to build fast and interactive user interfaces..."
    },
    {
      id: 2,
      title: "Understanding Components",
      content:
        "Components are the reusable building blocks of a React application..."
    }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Mini Blog – Home</h1>

      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <h2>{post.title}</h2>
          <p>{post.content.substring(0, 60)}...</p>

          <Link to={`/post/${post.id}`}>
            Read Full Post
          </Link>
        </div>
      ))}
    </div>
  );
}
