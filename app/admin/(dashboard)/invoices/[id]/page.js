import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/admin/StatusBadge";
import InvoiceForm from "@/components/admin/InvoiceForm";
import InvoiceDocument from "@/components/admin/InvoiceDocument";
import PrintButton from "@/components/admin/PrintButton";
import ConfirmAction from "@/components/admin/ConfirmAction";
import {
  updateDraftInvoice,
  finalizeInvoice,
  markInvoicePaid,
  reopenInvoice,
  deleteInvoice,
} from "../actions";

export default async function InvoiceDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: invoice } = await supabase
    .from("invoices")
    .select("*, students:student_id(id, name)")
    .eq("id", id)
    .single();

  if (!invoice) notFound();

  const { data: linkedAttendance } = await supabase
    .from("attendance")
    .select("id, fee_at_time, training_sessions:session_id(date, time, location)")
    .eq("invoice_id", id);

  const linkedRows = (linkedAttendance || [])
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

  const { data: lineItems } = await supabase
    .from("invoice_line_items")
    .select("id, description, amount")
    .eq("invoice_id", id);

  if (invoice.status !== "draft") {
    return (
      <div>
        <div className="flex items-center justify-between print:hidden">
          <Link href="/admin/invoices" className="text-sm text-neutral-500 hover:text-black">
            ← Back to Invoices
          </Link>
          <div className="flex gap-2">
            <PrintButton />
            {invoice.status === "finalized" && (
              <form action={markInvoicePaid.bind(null, invoice.id)}>
                <button
                  type="submit"
                  className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Mark as Paid
                </button>
              </form>
            )}
          </div>
        </div>

        <InvoiceDocument invoice={invoice} rows={linkedRows} lineItems={lineItems || []} />

        {invoice.status === "finalized" && (
          <div className="mt-8 max-w-md print:hidden">
            <ConfirmAction
              action={reopenInvoice.bind(null, invoice.id)}
              label="Reopen Invoice"
              confirmLabel="Yes, reopen (un-invoices sessions)"
              message={`Reopening will mark ${linkedRows.length} session(s) as uninvoiced again and move this invoice back to draft.`}
              variant="danger"
            />
          </div>
        )}
      </div>
    );
  }

  const { data: availableAttendance } = await supabase
    .from("attendance")
    .select("id, fee_at_time, training_sessions:session_id(date, time, location)")
    .eq("student_id", invoice.student_id)
    .is("invoice_id", null)
    .eq("invoiced", false);

  const availableRows = (availableAttendance || [])
    .filter((a) => a.training_sessions)
    .map((a) => ({
      id: a.id,
      fee_at_time: a.fee_at_time,
      date: a.training_sessions.date,
      time: a.training_sessions.time,
      location: a.training_sessions.location,
      selected: false,
    }));

  const rows = [...linkedRows, ...availableRows].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );

  const boundUpdate = updateDraftInvoice.bind(null, invoice.id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{invoice.invoice_number}</h1>
          <p className="mt-1 text-sm text-neutral-500">{invoice.students?.name}</p>
        </div>
        <StatusBadge status={invoice.status} />
      </div>

      <div className="mt-6">
        <InvoiceForm
          action={boundUpdate}
          rows={rows}
          lineItems={lineItems || []}
          discountType={invoice.discount_type}
          discountValue={invoice.discount_value}
          notes={invoice.notes || ""}
          submitLabel="Save Draft"
          studentName={invoice.students?.name}
          invoiceNumber={invoice.invoice_number}
        />
      </div>

      <div className="mt-6 flex items-center gap-2">
        <form action={finalizeInvoice.bind(null, invoice.id)}>
          <button
            type="submit"
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-100"
          >
            Finalize Invoice
          </button>
        </form>

        <ConfirmAction
          action={deleteInvoice.bind(null, invoice.id)}
          label="Delete Invoice"
          confirmLabel="Yes, delete permanently"
          message="This will permanently delete this draft invoice and release its linked sessions back to uninvoiced. This cannot be undone."
          variant="danger"
          redirectTo="/admin/invoices"
        />
      </div>
    </div>
  );
}
