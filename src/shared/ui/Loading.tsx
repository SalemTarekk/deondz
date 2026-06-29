interface LoadingProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
};

function Loading({ size = "md", className = "" }: LoadingProps) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      role="status"
      aria-label="Loading"
    >
      <div
        className={`animate-spin rounded-full border-primary/30 border-t-primary ${sizeMap[size]}`}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export { Loading };
export type { LoadingProps };
