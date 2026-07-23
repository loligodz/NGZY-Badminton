"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function parseStudentForm(formData) {
  const name = formData.get("name")?.toString().trim();
  const fee = Number(formData.get("fee_per_session"));
  const notes = formData.get("notes")?.toString().trim() || null;

  if (!name) return { error: "Name is required." };
  if (!Number.isFinite(fee) || fee <= 0) {
    return { error: "Fee per session must be a positive number." };
  }

  return { values: { name, fee_per_session: fee, notes } };
}

export async function createStudent(prevState, formData) {
  const { error, values } = parseStudentForm(formData);
  if (error) return { error };

  const supabase = await createClient();
  const { data, error: dbError } = await supabase
    .from("students")
    .insert(values)
    .select("id")
    .single();

  if (dbError) return { error: dbError.message };

  revalidatePath("/admin/students");
  redirect(`/admin/students/${data.id}`);
}

export async function updateStudent(id, prevState, formData) {
  const { error, values } = parseStudentForm(formData);
  if (error) return { error };

  const supabase = await createClient();
  const { error: dbError } = await supabase
    .from("students")
    .update(values)
    .eq("id", id);

  if (dbError) return { error: dbError.message };

  revalidatePath("/admin/students");
  revalidatePath(`/admin/students/${id}`);
  redirect(`/admin/students/${id}`);
}

export async function deleteStudent(id) {
  const supabase = await createClient();
  const { error } = await supabase.from("students").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      return {
        error:
          "This student has invoices on record and can't be deleted. Remove or reassign those invoices first.",
      };
    }
    return { error: error.message };
  }

  revalidatePath("/admin/students");
  return { success: true };
}
