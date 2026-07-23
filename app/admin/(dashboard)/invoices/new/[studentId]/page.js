import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import InvoiceForm from "@/components/admin/InvoiceForm";
import { generateInvoice } from "../../actions";

export default async function GenerateInvoicePage({ params }) {
  const { studentId } = await params;
  const supabase = await createClient();

  const { data: student } = await supabase
    .from("students")
    .select("id, name")
    .eq("id", studentId)
    .single();

  if (!student) notFound();

  const { data: attendance } = await supabase
    .from("attendance")
    .select("id, fee_at_time, training_sessions:session_id(date, time, location)")
    .eq("student_id", studentId)
    .is("invoice_id", null)
    .eq("invoiced", false);

  const rows = (attendance || [])
    .filter((a) => a.training_sessions)
    .map((a) => ({
      id: a.id,
      fee_at_time: a.fee_at_time,
      date: a.training_sessions.date,
      time: a.training_sessions.time,
      location: a.training_sessions.location,
      selected: true,
    }))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const boundGenerate = generateInvoice.bind(null, studentId);

  return (
    <div>
      <h1 className="text-2xl font-bold">New Invoice — {student.name}</h1>
      <div className="mt-6">
        <InvoiceForm
          action={boundGenerate}
          rows={rows}
          submitLabel="Create Draft Invoice"
          studentName={student.name}
        />
      </div>
    </div>
  );
}
