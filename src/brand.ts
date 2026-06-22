// Single source of truth for brand info. Swap values here once the
// real logo, colors, address, and phone are confirmed.

export const brand = {
  name: "The District Hand Car Wash",
  shortName: "The District",
  tagline: "Hand-detailed shine. Neighborhood pride.",
  description:
    "A premium hand car wash and detail studio in Houston's Medical Center area. We treat every vehicle like it's our own. Meticulous, fast, finished to a mirror shine.",
  neighborhood: "Medical Center",
  phone: "(832) 955-5376",
  phoneHref: "tel:+18329555376",
  email: "hello@thedistrictcarwash.com",
  emailHref: "mailto:hello@thedistrictcarwash.com",
  address: {
    line1: "8001 Braesmain Dr",
    line2: "Houston, TX 77025",
    mapsQuery: "8001 Braesmain Dr, Houston, TX 77025",
  },
  hours: [
    { day: "Mon to Fri", time: "8:00 AM to 7:00 PM" },
    { day: "Saturday", time: "8:00 AM to 7:00 PM" },
    { day: "Sunday", time: "9:00 AM to 5:00 PM" },
  ],
  owner: {
    name: "The District team",
    blurb:
      "We started The District because Houston deserves a hand wash that treats your car the way we'd treat our own. Every car gets the same craft, whether it's a daily commuter from down the street or a weekend toy out of the Medical Center garages.",
    photo: "/workerscleaningcar.webp",
  },
  social: {
    facebook:
      "https://www.facebook.com/people/The-District-Car-Wash/61588415404246/",
    instagram: "https://www.instagram.com/thedistrictcarwash/",
  },
};
