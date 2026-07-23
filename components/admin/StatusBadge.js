const STYLES = {
  draft: "bg-neutral-100 text-neutral-600",
  finalized: "bg-blue-50 text-blue-700",
  paid: "bg-green-50 text-green-700",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
        STYLES[status] || "bg-neutral-100 text-neutral-600"
      }`}
    >
      {status}
    </span>
  );
}
