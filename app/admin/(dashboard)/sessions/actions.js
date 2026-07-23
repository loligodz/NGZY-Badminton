"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createSession(prevState, formData) {
  const date = formData.get("date");
  const time = formData.get("time");
  const location = formData.get("location")?.toString().trim() || null;
  const notes = formData.get("notes")?.toString().trim() || null;

  if (!date) return { error: "Date is required." };
  if (!time) return { error: "Time is required." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("training_sessions")
    .insert({ date, time, location, notes })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/admin/sessions");
  redirect(`/admin/sessions/${data.id}`);
}

export async function matchNames(rawNames) {
  const names = Array.from(
    new Set(rawNames.map((n) => n.trim()).filter(Boolean))
  );

  if (names.length === 0) return { matched: [], unmatched: [] };

  const supabase = await createClient();
  const { data: students, error } = await supabase
    .from("students")
    .select("id, name, fee_per_session");

  if (error) throw new Error(error.message);

  const byLowerName = new Map(students.map((s) => [s.name.toLowerCase(), s]));

  const matched = [];
  const unmatched = [];

  for (const name of names) {
    const student = byLowerName.get(name.toLowerCase());
    if (student) {
      matched.push({
        name,
        studentId: student.id,
        studentName: student.name,
        fee: student.fee_per_session,
      });
    } else {
      unmatched.push(name);
    }
  }

  return { matched, unmatched };
}

export async function confirmAttendance(sessionId, { matchedStudentIds, newStudents }) {
  const supabase = await createClient();

  const createdIds = [];
  if (newStudents?.length) {
    const rows = newStudents.map((s) => ({ name: s.name, fee_per_session: s.fee }));
    const { data, error } = await supabase.from("students").insert(rows).select("id");
    if (error) return { error: error.message };
    createdIds.push(...data.map((d) => d.id));
  }

  const allStudentIds = [...(matchedStudentIds || []), ...createdIds];
  if (allStudentIds.length === 0) return { error: "No students selected." };

  const { data: freshStudents, error: fetchErr } = await supabase
    .from("students")
    .select("id, fee_per_session")
    .in("id", allStudentIds);

  if (fetchErr) return { error: fetchErr.message };

  const feeById = new Map(freshStudents.map((s) => [s.id, s.fee_per_session]));

  const attendanceRows = allStudentIds.map((studentId) => ({
    session_id: sessionId,
    student_id: studentId,
    fee_at_time: feeById.get(studentId),
  }));

  const { error: insertErr } = await supabase
    .from("attendance")
    .upsert(attendanceRows, {
      onConflict: "session_id,student_id",
      ignoreDuplicates: true,
    });

  if (insertErr) return { error: insertErr.message };

  revalidatePath(`/admin/sessions/${sessionId}`);
  revalidatePath("/admin/students");
  return { success: true };
}

async function sessionHasInvoicedAttendance(supabase, sessionId) {
  const { data } = await supabase
    .from("attendance")
    .select("id")
    .eq("session_id", sessionId)
    .not("invoice_id", "is", null)
    .limit(1);

  return Boolean(data && data.length > 0);
}

export async function deleteSession(id) {
  const supabase = await createClient();

  if (await sessionHasInvoicedAttendance(supabase, id)) {
    return {
      error:
        "This session has attendance linked to an invoice and can't be deleted. Remove it from that invoice first.",
    };
  }

  const { error } = await supabase.from("training_sessions").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/sessions");
  return { success: true };
}

export async function deleteSessions(ids) {
  if (!ids || ids.length === 0) return { error: "No sessions selected." };

  const supabase = await createClient();

  const { data: sessions } = await supabase
    .from("training_sessions")
    .select("id, date")
    .in("id", ids);
  const dateById = new Map((sessions || []).map((s) => [s.id, s.date]));

  const failed = [];
  for (const id of ids) {
    if (await sessionHasInvoicedAttendance(supabase, id)) {
      failed.push(dateById.get(id) || id);
      continue;
    }
    await supabase.from("training_sessions").delete().eq("id", id);
  }

  revalidatePath("/admin/sessions");

  if (failed.length > 0) {
    return {
      error: `${ids.length - failed.length} deleted. Could not delete (linked to an invoice): ${failed.join(", ")}.`,
    };
  }

  return { success: true };
}
