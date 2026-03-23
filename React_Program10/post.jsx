import { useParams, Link } from "react-router-dom";

export default function Post() {
  const { id } = useParams();

  const posts = [
    {
      id: 1,
      title: "React Introduction",
      content:
        "React is a JavaScript library developed by Facebook. It helps build fast and responsive user interfaces using components and Virtual DOM."
    },
    {
      id: 2,
      title: "Understanding Components",
      content:
        "Components are independent building blocks in React. They improve reusability and organization in applications."
    }
  ];

  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <h2>Post Not Found</h2>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Link to="/">Back to Home</Link>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
