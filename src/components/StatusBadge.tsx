interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status.toLowerCase().replace(/[^a-z]/g, '');
  return (
    <span className={`status-badge ${normalized}`}>
      <span className="dot" />
      {status}
    </span>
  );
}
