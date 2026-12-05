/** [CONFIRM] chip: a fact the clinic must confirm. Visible in development, never rendered in production. */
export default function Cf({ children }: { children?: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return <span className="cf">{children}</span>;
}
