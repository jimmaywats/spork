interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

export function Tag({ children, variant = "default", className = "" }: TagProps) {
  const variants = {
    default: "bg-border/50 text-foreground",
    primary: "bg-accent/10 text-accent",
    secondary: "bg-primary/10 text-primary",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
