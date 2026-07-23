import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export const metadata = {
  title: "Gallery | NGZY Badminton",
};

const PLACEHOLDER_COUNT = 9;

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Gallery
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        Moments from training, tournaments, and club events.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
          <PhotoPlaceholder
            key={i}
            label={`Photo ${i + 1}`}
            aspect="aspect-square"
          />
        ))}
      </div>
    </div>
  );
}
