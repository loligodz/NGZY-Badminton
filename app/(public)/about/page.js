import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export const metadata = {
  title: "About | NGZY Badminton",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        About NGZY
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        NGZY Badminton was founded to bring structured, athlete-style
        training to players of every level — not just casual play. Our
        coaches build real fundamentals, smart tactics, and the fitness base
        that competitive badminton demands.
      </p>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <PhotoPlaceholder label="Coach photo" />
          <h2 className="mt-4 text-xl font-bold">Head Coach</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Placeholder bio — years of competitive and coaching experience,
            areas of specialty, and coaching philosophy go here.
          </p>
        </div>
        <div>
          <PhotoPlaceholder label="Club history photo" />
          <h2 className="mt-4 text-xl font-bold">Our Story</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Placeholder club history — when NGZY started, what it has grown
            into, and what makes the training environment different.
          </p>
        </div>
      </div>
    </div>
  );
}
