import type { Metadata } from 'next'
import Image from 'next/image'

import { Button, Container, Heading, Prose, Stack } from '@/components/ui'
import { getSiteConfig } from '@/lib/globals'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

export default async function ThankYouPage() {
  const siteConfig = await getSiteConfig()
  const thankYou = siteConfig.thankYou
  const backgroundImage = resolveMedia(thankYou?.backgroundImage)

  return (
    <section className={cn('thank-you-section relative flex h-screen  justify-center overflow-hidden')}>
      <div className={cn('thank-you-content relative z-1')}>
        <Container>
          <Stack className="mx-auto max-w-456 mt-182 992:mt-220 items-center justify-center text-center" gap={26} mobileGap={18}>
            <div className={cn('pre-heading', 'justify-center', 'content-intro-eyebrow')}>
              <span>{thankYou?.eyebrow || 'Thank You'}</span>
            </div>
            <Heading className="mb-6 max-w-3/4" level={1} size={2}>
              {thankYou?.heading || 'Your enquiry has been received'}
            </Heading>
            <Prose className="mx-auto max-w-281 992:max-w-440" color="brand-light">
              {thankYou?.description ||
                "We'll be in touch shortly. In the meantime, feel free to keep exploring Acme Heritage."}
            </Prose>
            <Button aria-label="Back to homepage" as="a" color="brand" href="/" variant="outlined">
              {thankYou?.buttonLabel || 'Back to home'}
            </Button>
          </Stack>
        </Container>
      </div>

      <Image
        alt=""
        aria-hidden="true"
        className={cn('thank-you-flowers absolute bottom-0 left-0 z-0 w-full')}
        height={1296}
        src={backgroundImage?.url || '/assets/backgrounds/thankyou-bg.webp'}
        unoptimized
        width={2880}
      />
    </section>
  )
}

export const metadata: Metadata = {
  title: 'Thank You',
}
