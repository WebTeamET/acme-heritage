import Image from 'next/image'

import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { getSiteConfig } from '@/lib/globals'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

export default async function NotFound() {
  const siteConfig = await getSiteConfig()
  const notFound = siteConfig.notFound
  const backgroundImage = resolveMedia(notFound?.backgroundImage)

  return (
    <section className={cn('not-found-section relative flex h-screen items-center justify-center overflow-hidden')}>
      <div className={cn('not-found-content relative z-1')}>
        <Container>
          <Stack className="mx-auto max-w-456 items-center justify-center text-center" gap={26} mobileGap={18}>
            <div className={cn('pre-heading', 'justify-center', 'content-intro-eyebrow')}>
              <span>{notFound?.eyebrow || 'Error 404'}</span>
            </div>
            <Heading className="mb-6" level={1}>
              {notFound?.heading || "We couldn't find that page"}
            </Heading>
            <Prose className="mx-auto max-w-236" color="brand-light">
              {notFound?.description ||
                "The page you're looking for has been moved, renamed, or never existed."}
            </Prose>
            <Button aria-label="Back to homepage" as="a" color="brand" href="/" variant="outlined">
              {notFound?.buttonLabel || 'Back to home'}
            </Button>
          </Stack>
        </Container>
      </div>

      <Image
        alt=""
        aria-hidden="true"
        className={cn('not-found-flowers absolute bottom-0 left-0 z-0 w-full')}
        height={1296}
        src={backgroundImage?.url || '/assets/backgrounds/thankyou-bg.webp'}
        unoptimized
        width={2880}
      />
    </section>
  )
}
