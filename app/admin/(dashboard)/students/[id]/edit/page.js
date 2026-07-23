import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StudentForm from "@/components/admin/StudentForm";
import { updateStudent } from "../../actions";

export default async function EditStudentPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: student } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();

  if (!student) notFound();

  const boundUpdate = updateStudent.bind(null, id);

  return (
    <div>
      <h1 className="text-2xl font-bold">Edit {student.name}</h1>
      <div className="mt-6">
        <StudentForm action={boundUpdate} student={student} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
