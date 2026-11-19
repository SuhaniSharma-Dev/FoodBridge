import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="container page">
      <h1>Page not found</h1>
      <p className="muted">The page you opened does not exist or has moved.</p>
      <Link to="/" className="btn">Back to home</Link>
    </div>
  );
}
