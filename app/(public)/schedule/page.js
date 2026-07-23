export const metadata = {
  title: "Schedule | NGZY Badminton",
};

const TIMETABLE = [
  { day: "Monday", time: "6:00 – 7:00 PM", program: "Beginners (Recreational)" },
  { day: "Monday", time: "7:00 – 9:00 PM", program: "Competitive Squad" },
  { day: "Tuesday", time: "5:00 – 6:00 PM", program: "Junior Development (7–13)" },
  { day: "Wednesday", time: "7:00 – 9:00 PM", program: "Teens (14–20)" },
  { day: "Thursday", time: "8:00 – 9:30 PM", program: "Adults (25+)" },
  { day: "Saturday", time: "9:00 – 11:00 AM", program: "Competitive Squad" },
  { day: "Saturday", time: "11:00 AM – 12:00 PM", program: "Junior Development (7–13)" },
];

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Weekly Schedule
      </h1>
      <p className="mt-4 text-neutral-600">
        Our general recurring timetable. Exact courts and coaches may vary
        week to week — contact us to confirm before your first session.
      </p>

      <div className="mt-10 overflow-hidden rounded-lg border border-neutral-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-medium">Day</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Class</th>
            </tr>
          </thead>
          <tbody>
            {TIMETABLE.map((slot, i) => (
              <tr
                key={i}
                className="border-t border-neutral-200 odd:bg-white even:bg-neutral-50"
              >
                <td className="px-4 py-3 font-medium">{slot.day}</td>
                <td className="px-4 py-3">{slot.time}</td>
                <td className="px-4 py-3">{slot.program}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
