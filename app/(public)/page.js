import Link from "next/link";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-gold">
              ATTITUDE
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              NGZY Badminton
            </h1>
            <p className="mt-4 text-lg text-neutral-600">
              Train harder. Train smarter. Train like an athlete. Structured
              coaching for kids, teens, and adults — from first swing to
              competitive play.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/programs"
                className="rounded-md bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                View Programs
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-neutral-100"
              >
                Get In Touch
              </Link>
            </div>
          </div>
          <PhotoPlaceholder label="Team / training photo" aspect="aspect-[4/3]" />
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-neutral-200 bg-white p-5">
              <p className="font-semibold">Real Performance Improvement</p>
              <p className="mt-1 text-sm text-neutral-600">
                Structured training and smart gameplay techniques — not just
                play.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-5">
              <p className="font-semibold">Free Gym &amp; Track Sessions</p>
              <p className="mt-1 text-sm text-neutral-600">
                Off-court conditioning included for serious players.
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-5">
              <p className="font-semibold">International Competition</p>
              <p className="mt-1 text-sm text-neutral-600">
                Opportunities to compete beyond the local circuit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-lg bg-black px-6 py-8 text-center text-white sm:px-12">
          <p className="text-2xl font-black">Ready to level up?</p>
          <p className="mt-2 text-neutral-300">
            40% off your first group session. Bring a friend for $10 off.
            The more you train, the less you pay per session.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-gold px-5 py-3 text-sm font-semibold text-black hover:brightness-95"
            >
              Get Started
            </Link>
            <Link
              href="/programs"
              className="rounded-md border border-neutral-600 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-900"
            >
              See Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
