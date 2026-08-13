export type EventStatus = "tickets" | "sold-out" | "soon";

export interface NavLink {
  label: string;
  href: string;
}

export interface EventItem {
  id: string;
  number: string;
  name: string;
  date: string;
  location: string;
  status: EventStatus;
  statusLabel?: string;
  href: string;
  logoSrc?: string;
  description: string;
  highlight: string;
  ticketsHref: string;
  guestListHref: string;
}

export const brand = {
  brandName: "The People Society",
  shortName: "TPS",
  logoSrc: "/tps-logo.png",
  tagline: {
    primary: "BEYOND THE ORDINARY, CRAFTED FOR THE PEOPLE.",
    secondary: "A CURATED EXHIBITION OF THE SOCIETY",
  },
  accentColor: "#C45C3A",
  contactPhone: "8292985997",
  contactPhoneDisplay: "+1 (829) 298-5997",
  whatsappUrl: "https://wa.me/18292985997",
  instagramUrl: "https://www.instagram.com/thepeoplesociety.sdq/",
  location: "Santo Domingo, DR",
  nextEventDate: "September 05, 2026",
  nextEventName: "The Gallery",
  navigation: [
    { label: "Events", href: "#events" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
  events: [
    {
      id: "nocturne",
      number: "01",
      name: "The Gallery",
      date: "September 05",
      location: "Secret Location",
      status: "tickets",
      statusLabel: "Tickets",
      href: "#contact",
      logoSrc: "/the-gallery-logo.png",
      description:
        "Event details will be announced soon. Tickets are on sale now.",
      highlight: "TICKETS ON SALE - SECRET LOCATION - PREMIUM OPEN BAR",
      ticketsHref: "#contact",
      guestListHref: "#about",
    },
    {
      id: "peoples-collective",
      number: "02",
      name: "People's Collective",
      date: "September",
      location: "Location TBA",
      status: "soon",
      statusLabel: "Coming Soon",
      href: "#contact",
      description:
        "Reserved for those who know. Join the Guest List for early access.",
      highlight: "EVENT DETAILS COMING SOON.",
      ticketsHref: "#contact",
      guestListHref: "#about",
    },
    {
      id: "la-llorona",
      number: "03",
      name: "La Llorona",
      date: "October",
      location: "Location TBA",
      status: "soon",
      statusLabel: "Coming Soon",
      href: "#contact",
      description:
        "Event details will be announced soon. Join the Guest List for first access.",
      highlight: "EVENT DETAILS COMING SOON.",
      ticketsHref: "#contact",
      guestListHref: "#about",
    },
  ] satisfies EventItem[],
  heroVideo: "/hero-loop.mp4",
  heroImage:
    "https://images.unsplash.com/photo-1571266028241-5680d2be6b2b?auto=format&fit=crop&w=2000&q=80",
  community: {
    logoSrc: "/the-gallery-logo.png",
    logoAlt: "The Gallery",
    ticketProgress: 100,
    guestListSoldOut: true,
    // August 12, 2026 11:59 PM Atlantic Standard Time (UTC-4)
    guestlistClosesAt: "2026-08-12T23:59:00-04:00",
    secondary: [
      "Guest list is sold out.",
      "Tickets are available now.",
    ],
  },
  contact: {
    heading: "Reserve your spot for our next experience.",
    accentWord: "experience",
    body: [
      "Experience The People Society from your own reserved table.",
      "Availability is limited and reservations are confirmed on a first-come, first-served basis.",
    ],
  },
} as const;

export type BrandConfig = typeof brand;
