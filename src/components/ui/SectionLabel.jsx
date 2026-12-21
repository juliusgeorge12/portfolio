export default function SectionLabel({ children, className = "" }) {
  return (
    <p
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.17em] text-lilac ${className}`}
    >
      {children}
    </p>
  );
}
