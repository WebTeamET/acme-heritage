import { Container, Heading, Stack } from '@/components/ui'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'
import { Section } from './Section'

export function PressFeaturedIn({ sectionId, ...block }: BlockProps<'pressFeaturedIn'>) {
  const { heading, publicationColumnLabel, headlineColumnLabel, yearColumnLabel, typeColumnLabel } =
    block
  const items = block.features ?? []
  if (!items.length) return null

  return (
    <Section
      autoId={sectionId}
      className={cn('press-featured-section 768:py-80 py-50')}
      styling={block}
    >
      <Container variant="xl">
        <Stack gap={40} mobileGap={40}>
          <Heading level={2} size={3}>
            {heading}
          </Heading>

          <table className={cn('press-table block w-full')}>
            <thead className={cn('768:not-sr-only 768:block 768:w-full sr-only')}>
              <tr className={cn('press-table-row press-table-row-head')}>
                <th className={cn('press-table-column')} scope="col">
                  {publicationColumnLabel}
                </th>
                <th className={cn('press-table-column')} scope="col">
                  {headlineColumnLabel}
                </th>
                <th className={cn('press-table-column')} scope="col">
                  {yearColumnLabel}
                </th>
                <th className={cn('press-table-column')} scope="col">
                  {typeColumnLabel}
                </th>
              </tr>
            </thead>

            <tbody className={cn('block w-full')}>
              {items.map((feature, index) => (
                <tr className={cn('press-table-row')} key={feature.id ?? index}>
                  <th className={cn('press-table-cell press-table-title !no-underline')} scope="row">
                    {feature.publication}
                  </th>
                  <td className={cn('press-table-cell press-table-body')}>
                    <span className={cn('768:hidden')}>{headlineColumnLabel}: </span>
                    {feature.headline}
                  </td>
                  <td className={cn('press-table-cell press-table-meta-primary')}>
                    <span aria-hidden="true" className={cn('768:hidden px-8')}>
                      |
                    </span>
                    <span className={cn('768:hidden')}>{yearColumnLabel}: </span>
                    {feature.year}
                  </td>
                  <td className={cn('press-table-cell press-table-meta-secondary')}>
                    <span aria-hidden="true" className={cn('768:hidden px-8')}>
                      |
                    </span>
                    <span>{feature.type} </span>
                    <span className={cn('768:hidden')}>{typeColumnLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Stack>
      </Container>
    </Section>
  )
}
