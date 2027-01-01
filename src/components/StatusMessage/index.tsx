interface StatusMessageProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: React.ReactNode;
  role?: "alert" | "status";
}

export const StatusMessage = ({
  title,
  description,
  actionLabel,
  onAction,
  children,
  role = "status",
}: StatusMessageProps) => {
  return (
    <div
      role={role}
      className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-2xl bg-white px-6 py-12 text-center text-text shadow-sm"
    >
      <h2 className="text-xl font-medium text-heading">{title}</h2>

      {description && <p className="text-text-secondary">{description}</p>}

      {actionLabel && onAction && (
        <button type="button" className="btn btn-dark" onClick={onAction}>
          {actionLabel}
        </button>
      )}

      {children}
    </div>
  );
};
