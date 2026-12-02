import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function MapEmbed({ sectionId, ...block }: BlockProps<'mapEmbed'>) {
  const { embedUrl, title } = block

  return (
    <Section autoId={sectionId} className="map-embed-section general-padding" styling={block}>
      <div className="relative w-full min-h-608 map-embed-inner">
        <iframe
          src={embedUrl}
          className="map-embed-frame"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title={title}
        />
      </div>
    </Section>
  )
}
