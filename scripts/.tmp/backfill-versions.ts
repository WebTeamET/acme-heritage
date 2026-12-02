/**
 * One-off: give every existing journey/offer its first version row, so the admin list (which reads
 * the _v tables once drafts are on) shows them. Re-saves each doc as published with no data change.
 */
import { getPayload } from 'payload'
import config from '../../src/payload.config'
const payload = await getPayload({ config: await config })
for (const collection of ['journeys', 'offers'] as const) {
  const { docs } = await payload.find({ collection, limit: 1000, depth: 0, pagination: false })
  for (const doc of docs) {
    const existing = await payload.find({ collection, where: { id: { equals: doc.id } }, draft: true, depth: 0, limit: 1 })
    if (existing.totalDocs > 0) { console.log(`skip ${collection}/${doc.slug} (has version)`); continue }
    await payload.update({ collection, id: doc.id, data: { _status: 'published' }, depth: 0 })
    console.log(`versioned ${collection}/${doc.slug}`)
  }
}
process.exit(0)
