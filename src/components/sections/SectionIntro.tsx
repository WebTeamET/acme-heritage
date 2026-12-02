import Image from 'next/image'

import { CMSButton } from '@/components/CMSLink'
import { Heading, Parallax, Prose } from '@/components/ui'
import { resolveMedia } from '@/lib/media'
import { buildSectionStyling } from '@/lib/sectionStyling'
import { cn } from '@/lib/utils'

import type { BlockProps } from './BlockProps'
import { BookingWidget } from './BookingWidget'

type SectionIntroProps = BlockProps<'sectionIntro'>

function RoomsCollage({ collage }: { collage: SectionIntroProps['roomsCollage'] }) {
  const textile = resolveMedia(collage?.textileImage)
  const bugFrame = resolveMedia(collage?.bugFrameImage)
  const room = resolveMedia(collage?.roomImage)
  const polaroid = resolveMedia(collage?.polaroidImage)
  const notepad = resolveMedia(collage?.notepadImage)
  const sketchWoman = resolveMedia(collage?.sketchWomanImage)
  const sketchWoman2 = resolveMedia(collage?.sketchWomanImage2)

  return (
    <div className={cn('section-intro-collage')}>
      {textile && (
        <Parallax className={cn('section-intro-textile')} speed={16}>
          <Image
            alt={textile.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="204px"
            src={textile.url ?? ''}
            unoptimized
          />
        </Parallax>
      )}

      {bugFrame && (
        <div className={cn('section-intro-bug-frame')}>
          <Image
            alt={bugFrame.alt}
            className={cn('size-full border border-black object-cover')}
            width={158}
            height={212}
            sizes="158px"
            src={bugFrame.url ?? ''}
            unoptimized
          />
        </div>
      )}

      {room && (
        <Parallax className={cn('section-intro-room')} speed={12}>
          <Image
            alt={room.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="407px"
            src={room.url ?? ''}
            unoptimized
          />
        </Parallax>
      )}

      {(polaroid || notepad) && (
        <div className={cn('section-intro-notepad-cluster')}>
          {polaroid && (
            <Parallax className={cn('section-intro-polaroid')} speed={10}>
              <Image
                alt={polaroid.alt}
                className={cn('section-intro-photo-image')}
                fill
                sizes="274px"
                src={polaroid.url ?? ''}
                unoptimized
              />
            </Parallax>
          )}

          {notepad && (
            <div className={cn('section-intro-notepad')}>
              <Image
                alt={notepad.alt}
                className={cn('section-intro-photo-image')}
                fill
                sizes="201px"
                src={notepad.url ?? ''}
                unoptimized
              />
            </div>
          )}
        </div>
      )}

      {sketchWoman && (
        <Parallax className={cn('section-intro-sketch-woman')} speed={14}>
          <Image
            alt={sketchWoman.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="240px"
            src={sketchWoman.url ?? ''}
            unoptimized
          />
          {sketchWoman2 && (
            <div className={cn('section-intro-sketch')}>
              <Image
                alt={sketchWoman2.alt}
                className={cn('section-intro-photo-image')}
                fill
                sizes="212px"
                src={sketchWoman2.url ?? ''}
                unoptimized
              />
            </div>
          )}
        </Parallax>
      )}
    </div>
  )
}

function JourneysCollage({ collage }: { collage: SectionIntroProps['journeysCollage'] }) {
  const buddha = resolveMedia(collage?.buddhaImage)
  const templeSketchFrame = resolveMedia(collage?.templeSketchFrameImage)
  const templeSketch = resolveMedia(collage?.templeSketchImage)
  const tea = resolveMedia(collage?.teaImage)
  const chilis = resolveMedia(collage?.chilisImage)
  const postcard = resolveMedia(collage?.postcardImage)
  const postcardArt = resolveMedia(collage?.postcardArtImage)

  return (
    <div className={cn('section-intro-collage')}>
      {buddha && (
        <Parallax className={cn('section-intro-buddha')} speed={32}>
          <Image
            alt={buddha.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="482px"
            src={buddha.url ?? ''}
            unoptimized
          />
        </Parallax>
      )}

      {(templeSketchFrame || templeSketch) && (
        <Parallax className={cn('section-intro-temple-sketch')} speed={-32}>
          {templeSketchFrame && (
            <Image
              alt={templeSketchFrame.alt}
              className={cn('section-intro-photo-image drop-shadow-sketch')}
              fill
              sizes="196px"
              src={templeSketchFrame.url ?? ''}
              unoptimized
            />
          )}
          {templeSketch && (
            <Image
              alt={templeSketch.alt}
              className={cn('section-intro-photo-image px-6 py-4 mix-blend-hard-light')}
              fill
              sizes="183px"
              src={templeSketch.url ?? ''}
              unoptimized
            />
          )}
        </Parallax>
      )}

      {tea && (
        <Parallax className={cn('section-intro-tea')} speed={-24}>
          <Image
            alt={tea.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="407px"
            src={tea.url ?? ''}
            unoptimized
          />
        </Parallax>
      )}

      {chilis && (
        <Parallax className={cn('section-intro-chilis')} speed={-20}>
          <Image
            alt={chilis.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="189px"
            src={chilis.url ?? ''}
            unoptimized
          />
        </Parallax>
      )}

      {postcard && (
        <Parallax className={cn('section-intro-postcard')} speed={-24}>
          <Image
            alt={postcard.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="450px"
            src={postcard.url ?? ''}
            unoptimized
          />
          {postcardArt && (
            <div className="section-intro-postcard-art">
              <Image
                alt={postcardArt.alt}
                className={cn('mix-blend-darken', 'object-cover')}
                fill
                sizes="182px"
                src={postcardArt.url ?? ''}
                unoptimized
              />
            </div>
          )}
          {collage?.postcardNote && (
            <p className={cn('section-intro-postcard-note')}>{collage.postcardNote}</p>
          )}
        </Parallax>
      )}
    </div>
  )
}

export function SectionIntro({ sectionId, ...block }: SectionIntroProps) {
  const {
    variant,
    backgroundImage,
    backgroundImageMobile,
    eyebrow,
    heading,
    description,
    showCta,
    cta,
    showBooking,
    bookingUrl,
    roomsCollage,
    journeysCollage,
  } = block
  const background = resolveMedia(backgroundImage)
  const backgroundMobile = resolveMedia(backgroundImageMobile) ?? background
  const mobileBuddha = resolveMedia(journeysCollage?.buddhaImage)
  const headingLines = heading.split('\n').filter(Boolean)
  const { id, className, css } = buildSectionStyling(
    cn('section-intro-section', `section-intro-section--${variant}`),
    block,
    sectionId,
  )

  return (
    <section id={id} className={className}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      {background && (
        <Image
          alt=""
          aria-hidden="true"
          className={cn('section-intro-bg-image', 'max-1023:hidden')}
          fill
          sizes="1440px"
          src={background.url ?? ''}
          unoptimized
        />
      )}
      {backgroundMobile && (
        <Image
          alt=""
          aria-hidden="true"
          className={cn('section-intro-bg-image', '1023:hidden')}
          fill
          sizes="1440px"
          src={backgroundMobile.url ?? ''}
          unoptimized
        />
      )}

      <div className={cn('section-intro-canvas')}>
        <div className={cn('section-intro-text')}>
          {eyebrow && (
            <div className={cn('pre-heading', 'section-intro-eyebrow 992:mb-5 justify-center')}>
              <span>{eyebrow}</span>
            </div>
          )}

          <Heading level={1}>
            {headingLines.map((line, index) => (
              <span key={`${line}-${index}`} className={cn('section-intro-heading-line')}>
                {line}
              </span>
            ))}
          </Heading>

          {description && (
            <Prose
              className={cn('section-intro-description max-992:mt-24 mt-32 whitespace-break-spaces')}
              color="brand-light"
            >
              {description}
            </Prose>
          )}

          {showCta && cta?.label && (
            <CMSButton
              ariaLabel={cta.label}
              className={cn('section-intro-cta max-992:mt-24 mt-32')}
              color="brand"
              data={cta}
            />
          )}
        </div>

        {variant === 'rooms' && <RoomsCollage collage={roomsCollage} />}
        {variant === 'journeys' && <JourneysCollage collage={journeysCollage} />}
      </div>

      {variant === 'journeys' && mobileBuddha && (
        <div className={cn('section-intro-mobile-photo')}>
          <Image
            alt={mobileBuddha.alt}
            className={cn('section-intro-photo-image')}
            fill
            sizes="100vw"
            src={mobileBuddha.url ?? ''}
            unoptimized
          />
        </div>
      )}

      {showBooking && <BookingWidget bookingUrl={bookingUrl} />}
    </section>
  )
}
