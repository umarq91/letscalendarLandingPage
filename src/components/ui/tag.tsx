export function Tag({
  children,
  solid,
  className,
}: {
  children: React.ReactNode;
  solid?: boolean;
  className?: string;
}) {
  return (
    <span className={`editorial-tag ${solid ? 'editorial-tag-solid' : ''} ${className ?? ''}`}>
      {children}
    </span>
  );
}
