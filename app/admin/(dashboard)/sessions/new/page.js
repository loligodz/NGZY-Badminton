import SessionForm from "@/components/admin/SessionForm";

export default function NewSessionPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">New Session</h1>
      <div className="mt-6">
        <SessionForm />
      </div>
    </div>
  );
}
