import { getPayload } from 'payload'
import config from '../../src/payload.config'
const payload = await getPayload({ config: await config })
for (const collection of ['journeys', 'offers'] as const) {
  const plain = await payload.find({ collection, limit: 100, depth: 0 })
  const draft = await payload.find({ collection, limit: 100, depth: 0, draft: true })
  console.log(collection, 'find', plain.totalDocs, 'draft(admin list)', draft.totalDocs)
}
process.exit(0)
