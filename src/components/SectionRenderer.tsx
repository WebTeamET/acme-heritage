
import {
  ArticleBody,
  ContactDetails,
  ContentHighlight,
  ContentIntro,
  ContentSpotlight,
  DiningExperience,
  ExploreCategories,
  ExploreJourneys,
  ExploreOurJourneys,
  ExploreRestaurant,
  EnquiryForm,
  Faq,
  FeatureDetailsList,
  FeatureHighlight,
  FeatureStory,
  FeatureTabs,
  GalleryGrid,
  HorizontalScroll,
  ImageBanner,
  ImageSlider,
  ImageWithContent,
  ImageWithContentAndTitle,
  JournalListing,
  JourneyHorizontalScroll,
  LayeredFeature,
  LayeredMediaContent,
  LocationMap,
  MapEmbed,
  MosaicFeature,
  OurSuites,
  PartnersLogos,
  PolaroidFeatureList,
  PressedFlowers,
  PressDownloads,
  PressEnquiries,
  PressFeaturedIn,
  ScrapbookIntro,
  ScrollExpandFrame,
  SectionIntro,
  SignatureFeature,
  SliderWithContent,
  SplitScrollFeature,
  StatFeature,
  StayAccomodationCards,
  Stories,
  StoryTimeline,
  SuiteOverview,
  TestimonialCard,
  VisualFlow,
  WhatWeOffer,
  type PageBlock,
} from '@/components/sections'
import { getSectionId } from '@/lib/sectionId'

type SectionRendererProps = {
  blocks?: PageBlock[] | null
}

/** Maps each `blockType` in a page's layout to its section component. */
export function SectionRenderer({ blocks }: SectionRendererProps) {
  if (!blocks?.length) return null

  const seen: Record<string, number> = {}

  return (
    <>
      {blocks.map((block, index) => {
        const count = seen[block.blockType] ?? 0
        seen[block.blockType] = count + 1

        const sectionId = getSectionId(block.blockType, count > 0 ? count : undefined)
        const key = block.id ?? `${block.blockType}-${index}`

        switch (block.blockType) {
          case 'imageBanner':
            return <ImageBanner key={key} {...block} sectionId={sectionId} />
          case 'imageSlider':
            return <ImageSlider key={key} {...block} sectionId={sectionId} />
          case 'scrapbook-intro':
            return <ScrapbookIntro key={key} {...block} sectionId={sectionId} />
          case 'testimonial-card':
            return <TestimonialCard key={key} {...block} sectionId={sectionId} />
          case 'sectionIntro':
            return <SectionIntro key={key} {...block} sectionId={sectionId} />
          case 'featureHighlight':
            return <FeatureHighlight key={key} {...block} sectionId={sectionId} />
          case 'featureTabs':
            return <FeatureTabs key={key} {...block} sectionId={sectionId} />
          case 'contentHighlight':
            return <ContentHighlight key={key} {...block} sectionId={sectionId} />
          case 'enquiryForm':
            return <EnquiryForm key={key} {...block} sectionId={sectionId} />
          case 'contentIntro':
            return <ContentIntro key={key} {...block} sectionId={sectionId} />
          case 'signatureFeature':
            return <SignatureFeature key={key} {...block} sectionId={sectionId} />
          case 'statFeature':
            return <StatFeature key={key} {...block} sectionId={sectionId} />
          case 'stayAccomodationCards':
            return <StayAccomodationCards key={key} {...block} sectionId={sectionId} />
          case 'partners-logos':
            return <PartnersLogos key={key} {...block} sectionId={sectionId} />
          case 'visualFlow':
            return <VisualFlow key={key} {...block} sectionId={sectionId} />
          case 'scrollExpandFrame':
            return <ScrollExpandFrame key={key} {...block} sectionId={sectionId} />
          case 'horizontalScroll':
            return <HorizontalScroll key={key} {...block} sectionId={sectionId} />
          case 'journeyHorizontalScroll':
            return <JourneyHorizontalScroll key={key} {...block} sectionId={sectionId} />
          case 'faq':
            return <Faq key={key} {...block} sectionId={sectionId} />
          case 'galleryGrid':
            return <GalleryGrid key={key} {...block} sectionId={sectionId} />
          case 'articleBody':
            return <ArticleBody key={key} {...block} sectionId={sectionId} />
          case 'exploreCategories':
            return <ExploreCategories key={key} {...block} sectionId={sectionId} />
          case 'suiteOverview':
            return <SuiteOverview key={key} {...block} sectionId={sectionId} />
          case 'featureStory':
            return <FeatureStory key={key} {...block} sectionId={sectionId} />
          case 'contentSpotlight':
            return <ContentSpotlight key={key} {...block} sectionId={sectionId} />
          case 'mosaicFeature':
            return <MosaicFeature key={key} {...block} sectionId={sectionId} />
          case 'pressedFlowers':
            return <PressedFlowers key={key} {...block} sectionId={sectionId} />
          case 'imageWithContent':
            return <ImageWithContent key={key} {...block} sectionId={sectionId} />
          case 'whatWeOffer':
            return <WhatWeOffer key={key} {...block} sectionId={sectionId} />
          case 'exploreOurJourneys':
            return <ExploreOurJourneys key={key} {...block} sectionId={sectionId} />
          case 'polaroidFeatureList':
            return <PolaroidFeatureList key={key} {...block} sectionId={sectionId} />
          case 'pressFeaturedIn':
            return <PressFeaturedIn key={key} {...block} sectionId={sectionId} />
          case 'pressDownloads':
            return <PressDownloads key={key} {...block} sectionId={sectionId} />
          case 'pressEnquiries':
            return <PressEnquiries key={key} {...block} sectionId={sectionId} />
          case 'diningExperience':
            return <DiningExperience key={key} {...block} sectionId={sectionId} />
          case 'splitScrollFeature':
            return <SplitScrollFeature key={key} {...block} sectionId={sectionId} />
          case 'contactDetails':
            return <ContactDetails key={key} {...block} sectionId={sectionId} />
          case 'featureDetailsList':
            return <FeatureDetailsList key={key} {...block} sectionId={sectionId} />
          case 'exploreRestaurant':
            return <ExploreRestaurant key={key} {...block} sectionId={sectionId} />
          case 'sliderWithContent':
            return <SliderWithContent key={key} {...block} sectionId={sectionId} />
          case 'exploreJourneys':
            return <ExploreJourneys key={key} {...block} sectionId={sectionId} />
          case 'locationMap':
            return <LocationMap key={key} {...block} sectionId={sectionId} />
          case 'layeredFeature':
            return <LayeredFeature key={key} {...block} sectionId={sectionId} />
          case 'layeredMediaContent':
            return <LayeredMediaContent key={key} {...block} sectionId={sectionId} />
          case 'mapEmbed':
            return <MapEmbed key={key} {...block} sectionId={sectionId} />
          case 'ourSuites':
            return <OurSuites key={key} {...block} sectionId={sectionId} />
          case 'imageWithContentAndTitle':
            return <ImageWithContentAndTitle key={key} {...block} sectionId={sectionId} />
          case 'stories':
            return <Stories key={key} {...block} sectionId={sectionId} />
          case 'journalListing':
            return <JournalListing key={key} {...block} sectionId={sectionId} />
          case 'storyTimeline':
            return <StoryTimeline key={key} {...block} sectionId={sectionId} />
          default:
            return null
        }
      })}
    </>
  )
}
