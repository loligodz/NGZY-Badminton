"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function computeTotals(rows, selectedIds, discountType, discountValue) {
  const selected = rows.filter((r) => selectedIds.includes(r.id));
  const subtotal = selected.reduce((sum, r) => sum + Number(r.fee_at_time), 0);
  const discountAmount =
    discountType === "percent"
      ? subtotal * (discountValue / 100)
      : discountType === "fixed"
      ? discountValue
      : 0;
  const total = Math.max(subtotal - discountAmount, 0);
  return { subtotal, total };
}

function parseInvoiceForm(formData) {
  const attendanceIds = formData.getAll("attendance_ids");
  const discountType = formData.get("discount_type") || "none";
  const discountValue = Number(formData.get("discount_value") || 0);
  const notes = formData.get("notes")?.toString().trim() || null;

  if (attendanceIds.length === 0) return { error: "Select at least one session." };
  if (!["none", "percent", "fixed"].includes(discountType)) {
    return { error: "Invalid discount type." };
  }
  if (!Number.isFinite(discountValue) || discountValue < 0) {
    return { error: "Discount value must be zero or a positive number." };
  }

  return { attendanceIds, discountType, discountValue, notes };
}

export async function generateInvoice(studentId, prevState, formData) {
  const parsed = parseInvoiceForm(formData);
  if (parsed.error) return { error: parsed.error };
  const { attendanceIds, discountType, discountValue, notes } = parsed;

  const supabase = await createClient();

  const { data: rows, error: rowsErr } = await supabase
    .from("attendance")
    .select("id, fee_at_time")
    .in("id", attendanceIds)
    .eq("student_id", studentId)
    .is("invoice_id", null)
    .eq("invoiced", false);

  if (rowsErr) return { error: rowsErr.message };
  if (!rows || rows.length !== attendanceIds.length) {
    return { error: "Some selected sessions are no longer available. Refresh and try again." };
  }

  const { subtotal, total } = computeTotals(rows, attendanceIds, discountType, discountValue);

  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .insert({
      student_id: studentId,
      subtotal,
      discount_type: discountType,
      discount_value: discountValue,
      total,
      notes,
    })
    .select("id")
    .single();

  if (invErr) return { error: invErr.message };

  const { error: linkErr } = await supabase
    .from("attendance")
    .update({ invoice_id: invoice.id })
    .in("id", attendanceIds);

  if (linkErr) return { error: linkErr.message };

  revalidatePath("/admin/invoices");
  redirect(`/admin/invoices/${invoice.id}`);
}

export async function updateDraftInvoice(invoiceId, prevState, formData) {
  const supabase = await createClient();

  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .select("id, student_id, status")
    .eq("id", invoiceId)
    .single();

  if (invErr || !invoice) return { error: "Invoice not found." };
  if (invoice.status !== "draft") return { error: "Only draft invoices can be edited." };

  const parsed = parseInvoiceForm(formData);
  if (parsed.error) return { error: parsed.error };
  const { attendanceIds, discountType, discountValue, notes } = parsed;

  const { data: candidates, error: candErr } = await supabase
    .from("attendance")
    .select("id, fee_at_time, invoice_id")
    .eq("student_id", invoice.student_id)
    .or(`invoice_id.eq.${invoiceId},and(invoice_id.is.null,invoiced.eq.false)`);

  if (candErr) return { error: candErr.message };

  const candidateIds = new Set(candidates.map((c) => c.id));
  const invalidSelection = attendanceIds.some((id) => !candidateIds.has(id));
  if (invalidSelection) {
    return { error: "Some selected sessions are no longer available. Refresh and try again." };
  }

  const { subtotal, total } = computeTotals(candidates, attendanceIds, discountType, discountValue);

  const { error: updateErr } = await supabase
    .from("invoices")
    .update({
      subtotal,
      discount_type: discountType,
      discount_value: discountValue,
      total,
      notes,
    })
    .eq("id", invoiceId);

  if (updateErr) return { error: updateErr.message };

  const toRelease = candidates
    .filter((c) => c.invoice_id === invoiceId && !attendanceIds.includes(c.id))
    .map((c) => c.id);

  if (toRelease.length > 0) {
    const { error } = await supabase
      .from("attendance")
      .update({ invoice_id: null })
      .in("id", toRelease);
    if (error) return { error: error.message };
  }

  const { error: claimErr } = await supabase
    .from("attendance")
    .update({ invoice_id: invoiceId })
    .in("id", attendanceIds);

  if (claimErr) return { error: claimErr.message };

  revalidatePath(`/admin/invoices/${invoiceId}`);
  redirect(`/admin/invoices/${invoiceId}`);
}

export async function finalizeInvoice(invoiceId) {
  const supabase = await createClient();

  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .select("id, status")
    .eq("id", invoiceId)
    .single();

  if (invErr || !invoice) return { error: "Invoice not found." };
  if (invoice.status !== "draft") return { error: "Only draft invoices can be finalized." };

  const { error: attErr } = await supabase
    .from("attendance")
    .update({ invoiced: true })
    .eq("invoice_id", invoiceId);

  if (attErr) return { error: attErr.message };

  const { error: updErr } = await supabase
    .from("invoices")
    .update({ status: "finalized" })
    .eq("id", invoiceId);

  if (updErr) return { error: updErr.message };

  revalidatePath(`/admin/invoices/${invoiceId}`);
  revalidatePath("/admin/invoices");
  redirect(`/admin/invoices/${invoiceId}`);
}

export async function markInvoicePaid(invoiceId) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("invoices")
    .update({ status: "paid" })
    .eq("id", invoiceId)
    .eq("status", "finalized");

  if (error) return { error: error.message };

  revalidatePath(`/admin/invoices/${invoiceId}`);
  revalidatePath("/admin/invoices");
  redirect(`/admin/invoices/${invoiceId}`);
}

export async function reopenInvoice(invoiceId) {
  const supabase = await createClient();

  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .select("id, status")
    .eq("id", invoiceId)
    .single();

  if (invErr || !invoice) return { error: "Invoice not found." };
  if (invoice.status !== "finalized") return { error: "Only finalized invoices can be reopened." };

  const { error: attErr } = await supabase
    .from("attendance")
    .update({ invoiced: false })
    .eq("invoice_id", invoiceId);

  if (attErr) return { error: attErr.message };

  const { error: updErr } = await supabase
    .from("invoices")
    .update({ status: "draft" })
    .eq("id", invoiceId);

  if (updErr) return { error: updErr.message };

  revalidatePath(`/admin/invoices/${invoiceId}`);
  revalidatePath("/admin/invoices");
  return { success: true };
}
