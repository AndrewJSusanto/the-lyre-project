/*
 * Seasonal concert card. Posters go in /assets/concerts/<season>/ (~2000px JPG/WebP).
 * Hides itself after the last date when hideAfterLastDate is true.
 *
 * layout: "poster" (full-screen poster, clickable dates) | "side" | "banner"
 * poster: banner 16:9, portrait 4:5, mobile 9:16
 * hotspots: per poster image, one { x, y, w, h } box (percent) per date, same order as dates
 * dates[].link: Facebook event (a Facebook icon appears beside the date when set);
 *              a map-pin icon beside each date always opens Google Maps for the venue
 */

export const concert = {
  active: true,
  hideAfterLastDate: true,

  title: "Cradle",
  season: "Christmas",
  year: 2026,
  subtitle: "A TLP Christmas Concert",
  description: "",

  layout: "poster",
  poster: {
    banner: "/assets/concerts/cradle/banner.jpg",     // 16:9
    portrait: "/assets/concerts/cradle/portrait.jpg", // 4:5
    mobile: "/assets/concerts/cradle/mobile.jpg",     // 9:16
    alt: "Cradle, a Christmas concert by The Lyre Project, directed by Chris Susanto. "
       + "December 12 in Kitsilano at St. Augustine's Parish, December 18 in East Vancouver at "
       + "Corpus Christi Parish, and December 22 in Marpole at St. Anthony of Padua Parish, "
       + "all at 7:30 PM.",
  },

  dates: [
    {
      date: "2026-12-12",
      time: "7:30 PM",
      venue: "St. Augustine's Parish",
      address: "2028 W 7th Ave, Vancouver",
      link: "https://www.facebook.com/share/187gkPKqHV/",
      linkLabel: "Details",
    },
    {
      date: "2026-12-18",
      time: "7:30 PM",
      venue: "Corpus Christi Parish",
      address: "6350 Nanaimo St, Vancouver",
      link: "https://www.facebook.com/share/195QPJrfnx/",
      linkLabel: "Details",
    },
    {
      date: "2026-12-22",
      time: "7:30 PM",
      venue: "St. Anthony of Padua Parish",
      address: "8891 Montcalm St, Vancouver",
      link: "https://www.facebook.com/share/18svRdQEkr/",
      linkLabel: "Details",
    },
  ],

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
    background: "#0B1A3F",
    text: "#F3EBD3",
    accent: "#F3EBD3",
  },

  showInNav: true,
  showOnLanding: true,
  showSeasonOnLanding: false,
  landingImage: "/assets/concerts/cradle/title.webp",
};
