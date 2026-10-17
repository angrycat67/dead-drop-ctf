/**
 * Central Contact Configuration for Dead Drop CTF
 * Edit this file to update contact details for event leads and coordinators.
 */

export interface CoordinatorContact {
  role: string;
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
    name: "Abhay Emmanuel",
    // Replace with your active 10-digit mobile number:
    phone: "+91 93369 79321",
    phoneHref: "https://wa.me/919336979321",
    email: "abhayr.24.becs@acharya.ac.in",
    emailHref: "mailto:abhayr.24.becs@acharya.ac.in",
  } satisfies CoordinatorContact,

  // Co-Head Contact
  coHead: {
    role: "Event Co-Head",
    name: "Ethan Dsouza",
    phone: "+91 96064 18260",
    phoneHref: "https://wa.me/919606418260",
    email: "ethann.24.becs@acharya.ac.in",
    emailHref: "mailto:ethann.24.becs@acharya.ac.in",
  } satisfies CoordinatorContact,

  // Venue & Physical Coordinates
  venue: {
    title: "Acharya Institute of Technology",
    campus: "Acharya Dr. Sarvepalli Radhakrishnan Road",
    locality: "Soladevanahalli, Bangalore, Karnataka 560107",
    directionsUrl: "https://maps.app.goo.gl/mu3h1kMui8tMU4iW6",
    // Embedded Google Map source
    embedMapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1960.8300679032877!2d77.48378435988336!3d13.084053564550679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae236e37165bc5%3A0x775c53e4d8c418b9!2sAcharya%20Institute%20of%20Technology!5e1!3m2!1sen!2sus!4v1792232812626!5m2!1sen!2sus"
  },

  // Social & Community channels
  community: {
    club: "The Big O (TBO)",
    instagram: "https://www.instagram.com/thebigo_ait/",
    instagramHandle: "@thebigo_ait",
  },
};
