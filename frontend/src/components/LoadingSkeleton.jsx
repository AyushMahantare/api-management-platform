export default function LoadingSkeleton({ className = "h-24" }) {
  return <div className={`skeleton ${className}`} aria-label="Loading" />;
}
