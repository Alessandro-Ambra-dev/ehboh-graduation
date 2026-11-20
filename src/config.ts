// All the content of the site lives here: edit this file to change texts and links.

export const config = {
  name: "Elisotta",
  eventTitle: "Festa di Laurea Magistrale",

  start: "2026-12-05T12:00:00+01:00",
  end: "2026-12-05T19:00:00+01:00",
  dateLabel: "sabato 5 dicembre",
  timeLabel: "12:00 - 19:00",

  venue: "Villa Colombo",
  mapsUrl: "https://maps.app.goo.gl/ggEfUxuQPnhJvPi3A",

  dressCode: "glitter",
  dressCodeIdeas: [
    "Brillantino/i in faccia o da qualsiasi altra parte",
    "Glitter sui capelli",
    "Accessorio glitter",
    "Trucco glitter",
    "Vestito glitter",
    "…e tutto quello che vi fa brillare!",
  ],
  ps: "Vi consiglio scarpe comode perché si potrà ballare tutto il tempo!",

  // International format without "+" or spaces, e.g. "393331234567". Leave empty to hide the link.
  whatsappNumber: "",

  giftsUrl: "https://giftful.com/wishlists/rWY34LP5AnllvLfOLWB7",
  photosUrl: "https://drive.google.com/drive/folders/1B-K6XtGvarehPt5SkW1N5Ebk85rTIjPC",

  // Google Apps Script web app URL (see apps-script/README.md). Without it the form runs in demo mode.
  rsvpUrl: (import.meta.env.VITE_RSVP_URL as string | undefined)?.trim() ?? "",
} as const

export const whatsappLink = (text: string) =>
  config.whatsappNumber ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}` : ""
