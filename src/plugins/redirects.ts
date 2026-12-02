import { redirectsPlugin } from '@payloadcms/plugin-redirects'

import { isAdmin, isAdminOrEditor } from '../access'
import { syncRedirectsAfterChange, syncRedirectsAfterDelete } from '../lib/redirects'

export const redirects = redirectsPlugin({
  collections: ['pages'],
  // Expose all supported HTTP redirect statuses as a required `type` select,
  // defaulting to 301 (the common permanent case). src/middleware.ts serves
  // whichever status is chosen.
  redirectTypes: ['301', '302', '303', '307', '308'],
  redirectTypeFieldOverride: {
    defaultValue: '301',
    // Normalise the status to a bare integer-string so it always matches a select
    // option. Bulk CSV imports coerce "301" to a float and store "301.0", which
    // matches no option (renders blank in the list, fails re-save). parseInt fixes
    // both imported and manually-entered values: "301.0" → "301".
    hooks: {
      beforeValidate: [
        ({ value }) => {
          if (value === undefined || value === null || value === '') {
            return value
          }
          const parsed = parseInt(String(value), 10)
          return Number.isNaN(parsed) ? value : String(parsed)
        },
      ],
    },
  },
  // Rebuild the KV lookup map whenever a redirect is created, edited or removed.
  overrides: {
    admin: {
      group: 'Collection',
    },
    // Admins and editors manage redirects; only admins may delete. Read stays open to
    // authenticated staff. (KV sync reads via the Local API, which bypasses access anyway.)
    access: {
      read: isAdminOrEditor,
      create: isAdminOrEditor,
      update: isAdminOrEditor,
      delete: isAdmin,
    },
    hooks: {
      afterChange: [syncRedirectsAfterChange],
      afterDelete: [syncRedirectsAfterDelete],
    },
  },
})
