import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { site } from '@/config/site.config'

import { describe, it, beforeAll, afterAll, expect, vi } from 'vitest'

let payload: Payload
let formId: number | string

describe('Form submission notifications', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    const form = await payload.create({
      collection: 'forms',
      data: {
        title: 'Notification test',
        confirmationType: 'message',
        confirmationMessage: {
          root: {
            type: 'root',
            version: 1,
            format: '',
            indent: 0,
            direction: null,
            children: [
              {
                type: 'paragraph',
                version: 1,
                format: '',
                indent: 0,
                direction: null,
                children: [{ type: 'text', version: 1, text: 'Thanks' }],
              },
            ],
          },
        },
        fields: [
          { blockType: 'text', name: 'fullName', label: 'Full name' },
          { blockType: 'email', name: 'guestEmail', label: 'Email' },
        ],
        // A stale per-form recipient must be ignored — code owns the recipient.
        emails: [{ emailTo: 'someone-else@example.com', subject: 'stale' }],
      },
    } as never)
    formId = form.id
  })

  afterAll(async () => {
    if (!formId) return
    await payload.delete({ collection: 'form-submissions', where: { form: { equals: formId } } })
    await payload.delete({ collection: 'forms', id: formId })
  })

  it('sends exactly one email, to the reservations inbox, BCC leads, replying to the guest', async () => {
    const send = vi.spyOn(payload, 'sendEmail').mockResolvedValue(undefined as never)

    await payload.create({
      collection: 'form-submissions',
      data: {
        form: formId,
        submissionData: [
          { field: 'fullName', value: 'Ada <b>Lovelace</b>' },
          { field: 'guestEmail', value: 'ada@example.com' },
        ],
      },
    } as never)

    expect(send).toHaveBeenCalledTimes(1)
    const email = send.mock.calls[0][0] as Record<string, string>
    expect(email.to).toBe(process.env.CONTACT_INBOX || site.email.contactInbox)
    expect(email.cc).toBe(process.env.CONTACT_CC || site.email.contactCc)
    expect(email.bcc).toBe(process.env.LEADS_BCC || site.email.leadsBcc)
    expect(email.replyTo).toBe('ada@example.com')
    expect(email.subject).toBe('New enquiry: Notification test')
    expect(email.html).toContain('Full name')
    expect(email.html).toContain('Ada &#60;b&#62;Lovelace&#60;/b&#62;')
    expect(email.html).not.toContain('leads_id')
    send.mockRestore()
  })

  it('adds leads_id ZHI and UTM rows to the Stay enquiry notification', async () => {
    // Reuse the site's Stay enquiry type when the DB has one (slug is unique); else create it.
    const existing = await payload.find({ collection: 'enquiries', where: { slug: { equals: 'stay' } }, depth: 0, limit: 1 })
    const created = existing.docs[0]
      ? null
      : await payload.create({ collection: 'enquiries', data: { title: 'Stay', slug: 'stay', form: formId } } as never)
    const stayFormId = existing.docs[0] ? (existing.docs[0].form as number | string) : formId
    const send = vi.spyOn(payload, 'sendEmail').mockResolvedValue(undefined as never)

    try {
      const submission = await payload.create({
        collection: 'form-submissions',
        data: {
          form: stayFormId,
          submissionData: [
            { field: 'guestEmail', value: 'ada@example.com' },
            { field: 'utm_source', value: 'google' },
            { field: 'utm_campaign', value: 'autumn' },
          ],
        },
      } as never)
      if (created === null) await payload.delete({ collection: 'form-submissions', id: submission.id })

      const html = (send.mock.calls[0][0] as Record<string, string>).html
      expect(html).toMatch(/leads_id<\/th><td[^>]*>ZHI<\/td>/)
      expect(html).toMatch(/utm_source<\/th><td[^>]*>google<\/td>/)
      expect(html).toMatch(/utm_campaign<\/th><td[^>]*>autumn<\/td>/)
    } finally {
      send.mockRestore()
      if (created) await payload.delete({ collection: 'enquiries', id: created.id })
    }
  })
})
