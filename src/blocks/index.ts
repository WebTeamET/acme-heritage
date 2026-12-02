import { ArticleBody } from './ArticleBody'
import { ContactDetails } from './ContactDetails'
import { ContentHighlight } from './ContentHighlight'
import { ContentIntro } from './ContentIntro'
import { ContentSpotlight } from './ContentSpotlight'
import { DiningExperience } from './DiningExperience'
import { ExploreCategories } from './ExploreCategories'
import { ExploreJourneys } from './ExploreJourneys'
import { ExploreOurJourneys } from './ExploreOurJourneys'
import { ExploreRestaurant } from './ExploreRestaurant'
import { EnquiryForm } from './EnquiryForm'
import { Faq } from './Faq'
import { FeatureDetailsList } from './FeatureDetailsList'
import { FeatureHighlight } from './FeatureHighlight'
import { FeatureStory } from './FeatureStory'
import { FeatureTabs } from './FeatureTabs'
import { GalleryGrid } from './GalleryGrid'
import { HorizontalScroll } from './HorizontalScroll'
import { ImageBanner } from './ImageBanner'
import { ImageSlider } from './ImageSlider'
import { ImageWithContent } from './ImageWithContent'
import { ImageWithContentAndTitle } from './ImageWithContentAndTitle'
import { JournalListing } from './JournalListing'
import { JourneyHorizontalScroll } from './JourneyHorizontalScroll'
import { LayeredFeature } from './LayeredFeature'
import { LayeredMediaContent } from './LayeredMediaContent'
import { LocationMap } from './LocationMap'
import { MapEmbed } from './MapEmbed'
import { MosaicFeature } from './MosaicFeature'
import { OurSuites } from './OurSuites'
import { PartnersLogos } from './PartnersLogos'
import { PolaroidFeatureList } from './PolaroidFeatureList'
import { PressDownloads } from './PressDownloads'
import { PressEnquiries } from './PressEnquiries'
import { PressedFlowers } from './PressedFlowers'
import { PressFeaturedIn } from './PressFeaturedIn'
import { ScrapbookIntro } from './ScrapbookIntro'
import { ScrollExpandFrame } from './ScrollExpandFrame'
import { SectionIntro } from './SectionIntro'
import { SignatureFeature } from './SignatureFeature'
import { SliderWithContent } from './SliderWithContent'
import { SplitScrollFeature } from './SplitScrollFeature'
import { StatFeature } from './StatFeature'
import { StayAccomodationCards } from './StayAccomodationCards'
import { Stories } from './Stories'
import { StoryTimeline } from './StoryTimeline'
import { SuiteOverview } from './SuiteOverview'
import { TestimonialCard } from './TestimonialCard'
import { VisualFlow } from './VisualFlow'
import { WhatWeOffer } from './WhatWeOffer'

export const blocks = [
  ScrapbookIntro,
  TestimonialCard,
  PartnersLogos,
  PolaroidFeatureList,
  StatFeature,
  StayAccomodationCards,
  SectionIntro,
  SignatureFeature,
  FeatureHighlight,
  FeatureTabs,
  ContentHighlight,
  ImageBanner,
  ImageSlider,
  ContentIntro,
  VisualFlow,
  ScrollExpandFrame,
  HorizontalScroll,
  JourneyHorizontalScroll,
  Faq,
  EnquiryForm,
  ExploreCategories,
  SuiteOverview,
  FeatureStory,
  ContentSpotlight,
  MosaicFeature,
  PressedFlowers,
  ImageWithContent,
  WhatWeOffer,
  ExploreOurJourneys,
  PressFeaturedIn,
  PressDownloads,
  PressEnquiries,
  DiningExperience,
  SplitScrollFeature,
  ContactDetails,
  FeatureDetailsList,
  ExploreRestaurant,
  SliderWithContent,
  ExploreJourneys,
  LocationMap,
  LayeredFeature,
  LayeredMediaContent,
  MapEmbed,
  OurSuites,
  ImageWithContentAndTitle,
  Stories,
  JournalListing,
  StoryTimeline,
  GalleryGrid,
  ArticleBody,
]

/**
 * `blocks` minus SuiteOverview, for collections whose slug is long enough that SuiteOverview's
 * nested cta fields exceed SQLite's 63-char identifier cap (e.g. "experiences": `enum_experiences
 * _blocks_suite_overview_enquire_cta_mobile_variant` is 65 chars). SuiteOverview is Stay-specific
 * content anyway ("Suite" terminology), so it has no reason to appear outside Pages/Stays/Dining/
 * Wellness's shorter slugs.
 */
export const blocksWithoutSuiteOverview = blocks.filter((block) => block !== SuiteOverview)
