import type { CollectionAfterChangeHook } from 'payload'

import { site } from '@/config/site.config'
import { buildLabelMap, findEmailFieldNames, type RawFormField } from '@/lib/formLabels'

interface SubmissionValue {
  field: string
  value: unknown
}

/**
 * Lead-routing IDs, keyed by Enquiry Type slug (src/collections/Enquiries.ts). A submission to the
 * form linked from that type gets a `leads_id` row at the top of its notification, which the the core team
 * leads inbox (BCC) uses to attribute the lead.
 */
const LEADS_IDS: Record<string, string> = {
  stay: 'ACM',
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

// Loose check only — this decides whether the submitter's address is safe to use as Reply-To,
// not whether the submission is valid (the form's own validation already ran).
const looksLikeEmail = (value: string) => /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(value)

/**
 * Sends one notification per form submission to the contact inbox (CC reservations), for every form.
 *
 * The recipient is owned by code (`CONTACT_INBOX`, else `site.email.contactInbox`) rather than by
 * each Form doc's Emails tab, so no form can be left unwired or pointed at the wrong address. The
 * plugin's own per-form emails are switched off (`beforeEmail` in src/plugins/formBuilder.ts) and
 * the Emails tab hidden. Reply-To is the submitter's first `email` field, so the team can reply
 * straight to the guest. Failures are logged, never thrown — a mail outage must not lose the
 * submission, which is already saved by the time this runs.
 */
export const notifyReservations: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc

  const { payload } = req
  try {
    const formId = typeof doc.form === 'object' ? doc.form?.id : doc.form
    const form = await payload.findByID({ collection: 'forms', id: formId, depth: 0, req })
    const formFields = form.fields as RawFormField[] | undefined
    const labels = buildLabelMap(formFields)
    const submissionData = (doc.submissionData ?? []) as SubmissionValue[]

    const enquiry = await payload.find({
      collection: 'enquiries',
      where: { form: { equals: formId } },
      depth: 0,
      limit: 1,
      pagination: false,
      select: { slug: true },
      req,
    })
    const leadsId = LEADS_IDS[enquiry.docs[0]?.slug ?? '']
    const rowData = leadsId ? [{ field: 'leads_id', value: leadsId }, ...submissionData] : submissionData

    const rows = rowData
      .map(
        ({ field, value }) =>
          `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top">${escapeHtml(labels.get(field) ?? field)}</th>` +
          `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(String(value ?? '')) || '—'}</td></tr>`,
      )
      .join('')

    const emailFields = new Set(findEmailFieldNames(formFields))
    const replyTo = submissionData
      .filter(({ field }) => emailFields.has(field))
      .map(({ value }) => String(value ?? '').trim())
      .find(looksLikeEmail)

    const title =
      typeof form.title === 'string' ? form.title.replace(/\s+/g, ' ').trim() : 'Website form'

    await payload.sendEmail({
      to: process.env.CONTACT_INBOX || site.email.contactInbox,
      cc: process.env.CONTACT_CC || site.email.contactCc,
      bcc: process.env.LEADS_BCC || site.email.leadsBcc,
      ...(replyTo ? { replyTo } : {}),
      subject: `New enquiry: ${title}`,
      html:
        `<p>New submission from the <strong>${escapeHtml(title)}</strong> form on ${escapeHtml(site.brandName)}.</p>` +
        `<table cellspacing="0" cellpadding="0">${rows}</table>` +
        `<p style="color:#888;font-size:12px">Submission ID: ${escapeHtml(String(doc.id))}</p>`,
    })
  } catch (err) {
    payload.logger.error({ err }, `Form notification failed for submission ${doc.id}`)
  }

  return doc
}
