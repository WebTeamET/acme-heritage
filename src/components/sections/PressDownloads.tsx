import Image from 'next/image'

import { Button, Container, Heading, Stack } from '@/components/ui'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

export function PressDownloads({ sectionId, ...block }: BlockProps<'pressDownloads'>) {
  const { heading } = block
  const items = block.downloads ?? []
  if (!items.length) return null

  const hasUpdatedColumn = items.some((download) => Boolean(download.updated))

  return (
    <Section
      autoId={sectionId}
      className={cn('press-downloads-section 768:py-80 pb-50')}
      styling={block}
    >
      <Container variant="xl">
        <Stack gap={40} mobileGap={40}>
          <Heading level={2} size={3}>
            {heading}
          </Heading>

          <table
            className={cn(
              'press-table block w-full',
              hasUpdatedColumn && 'press-table--has-updated',
            )}
          >
            <thead className={cn('768:not-sr-only 768:block 768:w-full sr-only')}>
              <tr className={cn('press-table-row press-table-row-head')}>
                <th className={cn('press-table-column')} scope="col">
                  Resource
                </th>
                <th className={cn('press-table-column')} scope="col">
                  Description
                </th>
                {hasUpdatedColumn && (
                  <th className={cn('press-table-column')} scope="col">
                    Updated
                  </th>
                )}
                <th className={cn('press-table-column')} scope="col">
                  Format
                </th>
                <th className={cn('press-table-column sr-only')} scope="col">
                  Download
                </th>
              </tr>
            </thead>

            <tbody className={cn('block w-full')}>
              {items.map((download, index) => {
                const file = typeof download.file === 'object' ? download.file : null
                const href = file?.url ?? '#'

                return (
                  <tr className={cn('press-table-row')} key={download.id ?? index}>
                    <th className={cn('press-table-cell press-table-title')} scope="row">
                      {download.title}
                    </th>
                    <td className={cn('press-table-cell press-table-body')}>
                      {download.description}
                    </td>
                    {hasUpdatedColumn && (
                      <td
                        className={cn(
                          'press-table-cell press-table-meta-primary press-table-updated',
                        )}
                      >
                        {download.updated}
                      </td>
                    )}
                    <td className={cn('press-table-cell press-table-meta-primary')}>
                      {hasUpdatedColumn && (
                        <span aria-hidden="true" className={cn('768:hidden px-8')}>
                          |
                        </span>
                      )}
                      <span className={cn('768:hidden')}>Format: </span>
                      {download.format}
                    </td>
                    <td className={cn('press-table-cell press-table-download flex items-center')}>
                      <Button
                        aria-label={`Download ${download.title} (${download.format})`}
                        as="a"
                        className={cn('max-768:!hidden')}
                        color="brand"
                        download
                        href={href}
                        variant="outlined"
                      >
                        Download
                      </Button>

                      <a
                        aria-label={`Download ${download.title} (${download.format})`}
                        className={cn('768:hidden inline-flex items-center justify-center')}
                        download
                        href={href}
                      >
                        <Image
                          alt=""
                          aria-hidden="true"
                          height={18}
                          src="/assets/icons/press-download-icon.svg"
                          width={18}
                        />
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Stack>
      </Container>
    </Section>
  )
}
