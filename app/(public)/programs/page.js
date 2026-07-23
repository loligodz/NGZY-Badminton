import Link from "next/link";

export const metadata = {
  title: "Programs | NGZY Badminton",
};

const PROGRAMS = [
  {
    name: "Recreational Classes",
    tag: "Build strong fundamentals",
    ages: "Kids (7–13) · Teens (14–20) · Adults (25+)",
    description:
      "Grip, footwork, and stroke fundamentals in a relaxed, supportive group setting. Great for beginners and players who want to enjoy the game without the competitive grind.",
  },
  {
    name: "Competitive Classes",
    tag: "Train like an athlete, play to win",
    ages: "Ages 7–21 (serious players)",
    description:
      "Structured, athlete-level training — smart gameplay techniques, match strategy, and physical conditioning for players aiming to compete.",
  },
  {
    name: "Junior Development",
    tag: "For young players building a foundation",
    ages: "Ages 7–13",
    description:
      "Age-appropriate drills and games that build coordination, discipline, and a love for the sport early on.",
  },
  {
    name: "Private Coaching",
    tag: "One-on-one, fully personalized",
    ages: "All ages",
    description:
      "Focused, individualized sessions targeting your specific technique, fitness, or match-play goals.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Find Your Level
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600">
        Not just play — train with purpose. Whether you&apos;re picking up a
        racquet for the first time or training for competition, there&apos;s
        a class built for you.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {PROGRAMS.map((program) => (
          <div
            key={program.name}
            className="rounded-lg border border-neutral-200 p-6"
          >
            <h2 className="text-xl font-bold">{program.name}</h2>
            <p className="mt-1 text-sm font-medium text-gold">
              {program.tag}
            </p>
            <p className="mt-3 text-sm text-neutral-500">{program.ages}</p>
            <p className="mt-3 text-sm text-neutral-600">
              {program.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg bg-black px-6 py-8 text-center text-white sm:px-12">
        <p className="text-2xl font-black">40% Off Your First Group Session</p>
        <p className="mt-2 text-neutral-300">
          Bring a friend and get $10 off. The more you train, the less you
          pay per session.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-md bg-gold px-5 py-3 text-sm font-semibold text-black hover:brightness-95"
        >
          DM Us To Get Started
        </Link>
      </div>
    </div>
  );
}
