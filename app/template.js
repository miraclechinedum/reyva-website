/** Re-mounts on every navigation so each page gets a short entrance transition. */
export default function Template({ children }) {
  return <div className="page-transition">{children}</div>;
}
