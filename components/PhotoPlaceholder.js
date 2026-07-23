// Stand-in for real photos. The photos shared in chat can't be saved to
// /public directly (no file path) — drop real images into /public and swap
// these for <Image> components once files are available.
export default function PhotoPlaceholder({ label, className = "", aspect = "aspect-[4/3]" }) {
  return (
    <div
      className={`${aspect} ${className} flex items-center justify-center rounded-lg border border-dashed border-neutral-300 bg-neutral-100 text-center text-sm text-neutral-400 px-4`}
    >
      {label || "Photo placeholder"}
    </div>
  );
}
