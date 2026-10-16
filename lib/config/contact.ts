/**
 * Central Contact Configuration for Dead Drop CTF
 * Edit this file to update contact details for event leads and coordinators.
 */

export interface CoordinatorContact {
  role: string;
  badge: string;
  name: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  notes?: string;
}

export const CONTACT_CONFIG = {
  title: "Contact & Coordinators",
  description:
    "Direct communication channels for Dead Drop CTF event heads, query resolution, and venue navigation.",

  // Primary Event Head (Abhay Emmanuel)
  head: {
    role: "Event Head",
    badge: "Event Head",
    name: "Abhay Emmanuel",
    // Replace with your active 10-digit mobile number:
    phone: "+91 9336979321",
    phoneHref: "tel:+919336979321",
    email: "abhayr.24.becs@acharya.ac.in",
    emailHref: "mailto:abhayr.24.becs@acharya.ac.in",
  } satisfies CoordinatorContact,

  // Co-Head Contact
  coHead: {
    role: "Event Co-Lead",
    badge: "CO-HEAD",
    name: "Ethan Dsouza",
    phone: "+91 96064 18260",
    phoneHref: "tel:+919606418260",
    email: "ethann.24.becs@acharya.ac.in",
    emailHref: "mailto:ethann.24.becs@acharya.ac.in",
  } satisfies CoordinatorContact,

  // Venue & Physical Coordinates
  venue: {
    title: "Acharya Institute of Technology",
    campus: "Acharya Dr. Sarvepalli Radhakrishnan Road",
    locality: "Soladevanahalli, Bangalore, Karnataka 560107",
    directionsUrl: "https://maps.app.goo.gl/mu3h1kMui8tMU4iW6",
    // Tiny embedded Google Map source requested
    embedMapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d485.78061185572744!2d77.48421692740023!3d13.08365991557151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae236e37165bc5%3A0x775c53e4d8c418b9!2sAcharya%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1792054703730!5m2!1sen!2sin",
  },

  // Social & Community channels
  community: {
    club: "The Big O (TBO)",
    instagram: "https://www.instagram.com/thebigo_ait/",
    instagramHandle: "@thebigo_ait",
  },
};
