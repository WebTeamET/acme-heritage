'use client'

import { useState } from 'react'
import Image from 'next/image'
import { domAnimation, LazyMotion, m } from 'motion/react'

import { Container, Button, Heading, Prose, Stack } from '@/components/ui'

import { Section } from './Section'
import type { BlockProps } from './BlockProps'

export function Faq({ sectionId, ...block }: BlockProps<'faq'>) {
  const items = block.items ?? []
  const [openFaqId, setOpenFaqId] = useState(items[0]?.id ?? '')

  function toggleFaq(faqId: string) {
    setOpenFaqId((currentOpenFaqId) => (currentOpenFaqId === faqId ? '' : faqId))
  }

  return (
    <Section autoId={sectionId} className="faq-section general-padding" styling={block}>
      <Container className='375:px-32 px-24 max-w-702 mx-auto'>
        <Stack
          gap={64}
          mobileGap={64}
          className="faq-content"
        >
          <Heading
            level={2}
            size={2}
            className="faq-title"
          >
            {block.heading}
          </Heading>

          <Stack
            gap={0}
            mobileGap={0}
            className="faq-list"
          >
            <LazyMotion features={domAnimation} strict>
              {items.map((faqItem, index) => {
                const faqId = faqItem.id ?? `faq-${index}`
                const isOpen = openFaqId === faqId
                const answerId = `${faqId}-answer`

                return (
                  <article
                    key={faqId}
                    className="faq-item"
                  >
                    <div className="faq-trigger-wrapper">
                      <Stack
                        direction="row"
                        gap={16}
                        mobileGap={12}
                        align="center"
                        justify="between"
                        className="faq-trigger-row"
                      >
                        <Heading
                          level={3}
                          size={5}
                          uppercase={false}
                          className="faq-question"
                        >
                          {faqItem.question}
                        </Heading>
                        <span
                          aria-hidden="true"
                          className="faq-toggle-symbol"
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </Stack>
                      <Button
                        type="button"
                        variant="link"
                        color="brand"
                        aria-label={`${isOpen ? 'Close' : 'Open'} ${faqItem.question}`}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => toggleFaq(faqId)}
                        className="faq-toggle"
                      >
                        <span className="sr-only">
                          {`${isOpen ? 'Close' : 'Open'} ${faqItem.question}`}
                        </span>
                      </Button>
                    </div>

                    <m.div
                      id={answerId}
                      aria-hidden={!isOpen}
                      initial={false}
                      animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      className='faq-answer-motion'
                    >
                      <Prose color='brand' className="faq-answer">
                        {faqItem.answer}
                      </Prose>
                    </m.div>
                    <Image
                      src="/assets/icons/faq-line.svg"
                      width={638}
                      height={1}
                      alt=""
                      aria-hidden="true"
                      className="faq-line"
                    />
                  </article>
                )
              })}
            </LazyMotion>
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
