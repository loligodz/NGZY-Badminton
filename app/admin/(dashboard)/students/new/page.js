import StudentForm from "@/components/admin/StudentForm";
import { createStudent } from "../actions";

export default function NewStudentPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">New Student</h1>
      <div className="mt-6">
        <StudentForm action={createStudent} submitLabel="Create Student" />
      </div>
    </div>
  );
}
