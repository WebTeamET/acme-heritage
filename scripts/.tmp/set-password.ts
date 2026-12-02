/** One-off: set a user's password via the Local API (hashes it the Payload way). */
import { getPayload } from 'payload'
import config from '../../src/payload.config'
const email = process.env.USER_EMAIL
const password = process.env.NEW_PASSWORD
if (!email || !password) throw new Error('Set USER_EMAIL and NEW_PASSWORD')
const payload = await getPayload({ config: await config })
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
if (!docs[0]) throw new Error(`No user ${email}`)
await payload.update({ collection: 'users', id: docs[0].id, data: { password, loginAttempts: 0, lockUntil: null } as never })
console.log(`✓ Password updated for ${email}`)
process.exit(0)
