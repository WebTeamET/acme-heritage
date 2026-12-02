import { importExportPlugin } from '@payloadcms/plugin-import-export'

import { isAdmin } from '../access'
import { relativeUploadURLs } from '../lib/uploads'

// Bulk CSV/JSON import + export in the admin, scoped to redirects (e.g. a one-time
// migration load). Sync mode (disableJobsQueue) because Workers has no background
// jobs runner — the import is processed inline in the request, fine for the low
// hundreds of redirects our sites have. Export is download-only (disableSave) so
// it never writes a file to R2. Imports create redirects via the normal Payload
// create op, so the redirects afterChange hook fires and the KV map updates.
export const importExport = importExportPlugin({
  // Bulk import/export is admin tooling — lock both generated collections to admins. The
  // overrides receive the plugin's default collection and return it with access applied.
  // Both are R2-backed upload collections (see r2Storage in src/payload.config.ts), so they get
  // the same relative-URL treatment as media — their download links must work on every host too.
  overrideImportCollection: ({ collection }) => ({
    ...collection,
    admin: { ...collection.admin, group: 'Collection' },
    access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
    hooks: {
      ...collection.hooks,
      afterRead: [...(collection.hooks?.afterRead ?? []), relativeUploadURLs],
    },
  }),
  overrideExportCollection: ({ collection }) => ({
    ...collection,
    admin: { ...collection.admin, group: 'Collection' },
    access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
    hooks: {
      ...collection.hooks,
      afterRead: [...(collection.hooks?.afterRead ?? []), relativeUploadURLs],
    },
  }),
  collections: [
    {
      slug: 'redirects',
      import: {
        disableJobsQueue: true,
        // NOTE: do NOT auto-delete the import record after a successful import.
        // The plugin's admin UI navigates to and re-reads the just-created import
        // record to render the results summary; deleting it (even deferred via
        // `waitUntil`) races that refetch and yields "document with ID N could not
        // be found". Clean up spent imports manually instead — selecting an import
        // row and deleting it also removes its R2 file via the storage adapter.
      },
      export: { disableJobsQueue: true, disableSave: true },
    },
  ],
})
