export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export type RoomText = {
  slug: string;
  name: string;
  summary: string;
  capacityLabel: string;
  beddingNote: string;
  bookingNote: string;
};

export type Dictionary = {
  lang: Locale;
  ogLocale: string;
  nav: {
    rooms: string;
    about: string;
    gallery: string;
    location: string;
    amenities: string;
    faq: string;
    contact: string;
    lookup: string;
    bookNow: string;
    menuOpen: string;
    menuClose: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    lede: string;
    callCta: string;
    viewRoomsCta: string;
    factsAriaLabel: string;
    facts: readonly { title: string; detail: string; isPhone?: boolean }[];
    roomsTitle: string;
    roomsLead: string;
    roomDetailsCta: string;
    roomAskCta: string;
    locationTitle: string;
    locationCta: string;
    amenitiesTitle: string;
    amenitiesLead: string;
    amenitiesCta: string;
    reviewsCta: string;
    galleryTitle: string;
    galleryLakeCaption: string;
    galleryRoomCaption: string;
    galleryCta: string;
    faqTitle: string;
    faqItems: readonly { id: string; question: string; answer: string; actionHref?: string; actionLabel?: string }[];
    bookingTitle: string;
    bookingLead: string;
    bookingCallLabel: string;
  };
  roomsPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lede: string;
    backAllRooms: string;
    detailHeading: string;
    capacityLabel: string;
    beddingLabel: string;
    rateLabel: string;
    callToBook: string;
    sendRequest: string;
  };
  locationPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lede: string;
    highlights: readonly string[];
    walkingRouteCta: string;
    openMapsCta: string;
    bookCta: string;
    mapTitle: string;
  };
  contactPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    callCta: string;
    facebookCta: string;
    formTitle: string;
    formLead: string;
    formLoading: string;
  };
  rooms: readonly RoomText[];
};
