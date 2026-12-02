/*
 * CONCERT — the seasonal concert card shown right below the landing card.
 *
 * Each season:
 *   1. Put the poster files in /assets/concerts/<season-name>/  (e.g. /assets/concerts/2026-christmas/)
 *      Export them as .jpg or .webp around 2000px on the long side — not full-size PNGs.
 *   2. Fill in the fields below and set `active: true`.
 *   3. After the season, set `active: false` (or leave `hideAfterLastDate` on and it hides itself).
 *
 * Fields
 *   active             true = show the card, false = hide it everywhere (card, nav link, landing link)
 *   hideAfterLastDate  true = automatically hide the day after the last date passes
 *   title, subtitle    headline text
 *   description        (optional) short paragraph under the title
 *   layout             "poster" = the poster IS the card: full screen, with a clickable spot over each
 *                                  date printed on it (use when the dates are part of the artwork)
 *                      "side"   = portrait poster beside the dates (best for a tall poster)
 *                      "banner" = wide poster across the top, dates underneath (best for a landscape banner)
 *   poster             banner   = wide/landscape image, ~16:9  ("poster": landscape screens / "banner" layout)
 *                      portrait = tall image, ~4:5 or 3:4  ("poster": tablets, tall windows / "side" layout)
 *                      mobile   = phone image, ~9:16       (phones; falls back to portrait)
 *                      alt      = a short description of the poster for screen readers
 *                      Any poster you don't have can be left out.
 *   dates              one entry per performance:
 *                        date      "YYYY-MM-DD"
 *                        time      as it should read, e.g. "7:30 PM"
 *                        venue     venue name
 *                        address   (optional) street address — becomes a Google Maps link
 *                        link      (optional) ticket / event page URL
 *                        linkLabel (optional) button text, default "Details"
 *   hotspots           ("poster" layout only) where each date sits on each poster image, so it can be
 *                      clicked. One { x, y, w, h } box per date, in the same order as `dates`, in
 *                      percent of the image: x/y = top-left corner, w/h = size. Tip: open the image in
 *                      Preview, Tools > Show Inspector, and divide the cursor position by the image size.
 *                      Clicking a date opens its `link`, or Google Maps for the venue if there's no link.
 *   colors             (optional) match the card to this season's poster
 *   showInNav          true = add a link to the top menu
 *   showOnLanding      true = add an "In Concert: ..." link on the landing video
 */

export const concert = {
  active: true,
  hideAfterLastDate: true,

  title: "Cradle",
  subtitle: "A TLP Christmas Concert",
  description: "",

  layout: "poster",
  poster: {
    banner: "/assets/concerts/cradle/banner.jpg",     // Cradle Screen Size 1 (16:9)
    portrait: "/assets/concerts/cradle/portrait.jpg", // Cradle IG Post (4:5)
    mobile: "/assets/concerts/cradle/mobile.jpg",     // Cradle IG Story 1 (9:16)
    alt: "Cradle, a Christmas concert by The Lyre Project, directed by Chris Susanto. "
       + "December 12 in Kitsilano at St. Augustine's Parish, December 18 in East Vancouver at "
       + "Corpus Christi Parish, and December 22 in South Vancouver at St. Anthony of Padua Parish, "
       + "all at 7:30 PM.",
  },

  dates: [
    {
      date: "2026-12-12",
      time: "7:30 PM",
      venue: "St. Augustine's Parish",
      address: "Kitsilano, Vancouver",
      link: "",
      linkLabel: "Details",
    },
    {
      date: "2026-12-18",
      time: "7:30 PM",
      venue: "Corpus Christi Parish",
      address: "6350 Nanaimo St, Vancouver",
      link: "",
      linkLabel: "Details",
    },
    {
      date: "2026-12-22",
      time: "7:30 PM",
      venue: "St. Anthony of Padua Parish",
      address: "8891 Montcalm St, Vancouver",
      link: "",
      linkLabel: "Details",
    },
  ],

  // percent boxes around each date line on each image (same order as `dates`)
  hotspots: {
    banner: [
      { x: 7, y: 15, w: 34, h: 12 },
      { x: 7, y: 27.6, w: 34, h: 12.2 },
      { x: 7, y: 40.4, w: 34, h: 12.4 },
    ],
    portrait: [
      { x: 7.5, y: 7.4, w: 48.5, h: 7.8 },
      { x: 7.5, y: 15.8, w: 48.5, h: 8.2 },
      { x: 7.5, y: 24.6, w: 48.5, h: 8.4 },
    ],
    mobile: [
      { x: 6, y: 13.8, w: 60, h: 7.7 },
      { x: 6, y: 21.8, w: 60, h: 7.2 },
      { x: 6, y: 29.6, w: 60, h: 7.4 },
    ],
  },

  colors: {
    background: "#0B1A3F", // night-sky navy from the poster
    text: "#F3EBD3",       // poster cream
    accent: "#F3EBD3",
  },

  showInNav: true,
  showOnLanding: true,
};
