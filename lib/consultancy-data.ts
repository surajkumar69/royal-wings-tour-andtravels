export interface MainService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  sectionHref: string;
  iconName: "FileCheck2" | "Plane" | "Building2" | "GraduationCap";
  whatsappMessage: string;
}

export interface VisaDestination {
  id: string;
  name: string;
  region: "Middle East" | "Europe & UK" | "Americas & Pacific" | "Global";
  image: string;
  imageAlt: string;
  description: string;
  documentationGuidance: string[];
  whatsappMessage: string;
}

export interface DubaiSetupService {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: "Building2" | "Landmark" | "Briefcase" | "FileText" | "FolderCheck" | "Compass";
  whatsappMessage: string;
}

export interface StudentVisaDestination {
  id: string;
  country: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  guidancePoints: string[];
  whatsappMessage: string;
}

export interface TourPackage {
  id: string;
  name: string;
  category: "International" | "Domestic";
  regionLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export const HERO_HIGHLIGHTS = [
  {
    title: "Saudi Hajj & Umrah & Dubai Visas",
    description: "Priority visa & package guidance for Saudi Arabia, Dubai, and global destinations",
    href: "#visas",
  },
  {
    title: "International Flight Ticketing",
    description: "Domestic & international one-way and round-trip fare enquiries",
    href: "#flights",
  },
  {
    title: "Dubai Company Setup",
    description: "Mainland, Free Zone & corporate registration assistance in Dubai",
    href: "#dubai-business",
  },
] as const;

export const MAIN_SERVICES: MainService[] = [
  {
    id: "visa-assistance",
    title: "Visa Assistance",
    subtitle: "Saudi Hajj & Umrah, Dubai & Global",
    description:
      "Priority visa guidance for Saudi Arabia (Hajj & Umrah packages), Dubai, Oman (Muscat), Schengen, USA, UK, Canada, and global destinations.",
    image: "/images/service-visa-assistance.jpg",
    imageAlt: "Passport, boarding documents, and travel paperwork arranged for international visa consultation",
    sectionHref: "#visas",
    iconName: "FileCheck2",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about International Visa Assistance (Saudi Hajj & Umrah / Dubai / Global).",
  },
  {
    id: "flight-ticketing",
    title: "Flight Ticketing",
    subtitle: "Domestic & International Fares",
    description:
      "Domestic and international flight booking assistance, one-way tickets and round-trip tickets.",
    image: "/images/service-flight-ticketing.jpg",
    imageAlt: "Commercial wide-body passenger aircraft cruising above golden-hour clouds",
    sectionHref: "#flights",
    iconName: "Plane",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about Domestic / International Flight Ticketing.",
  },
  {
    id: "dubai-company-setup",
    title: "Dubai Company Setup",
    subtitle: "UAE Business Formation",
    description:
      "Assistance with new company formation, business registration and Dubai business setup.",
    image: "/images/service-dubai-business.jpg",
    imageAlt: "Modern Dubai financial skyline at sunset for company formation and corporate setup",
    sectionHref: "#dubai-business",
    iconName: "Building2",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about Dubai Company Formation and Business Setup.",
  },
  {
    id: "student-visa",
    title: "Student Visa",
    subtitle: "International Education",
    description:
      "Student visa application assistance for international education destinations.",
    image: "/images/service-student-visa.jpg",
    imageAlt: "Historic international university campus courtyard in warm morning sunlight",
    sectionHref: "#student-visas",
    iconName: "GraduationCap",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about Student Visa assistance.",
  },
];

export const VISA_DESTINATIONS: VisaDestination[] = [
  {
    id: "saudi-hajj-umrah-visa",
    name: "Saudi Arabia (Hajj & Umrah Visa Package)",
    region: "Middle East",
    image: "/images/visa-saudi-hajj-umrah.jpg",
    imageAlt: "Masjid al-Haram and the Holy Kaaba in Makkah, Saudi Arabia",
    description:
      "Our top specialty: complete Hajj & Umrah visa package guidance for Saudi Arabia, covering pilgrimage documentation, flight coordination, and Makkah/Madinah stays.",
    documentationGuidance: [
      "Valid passport (minimum 6 months validity) & passport photographs",
      "Pilgrim registration, vaccination & itinerary checklist review",
      "Coordinated round-trip flights & Makkah / Madinah accommodation",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about the Hajj & Umrah Visa Package for Saudi Arabia.",
  },
  {
    id: "dubai-visa",
    name: "Dubai Visa",
    region: "Middle East",
    image: "/images/visa-dubai.jpg",
    imageAlt: "Burj Khalifa Lake and Downtown Dubai skyline illuminated at night",
    description:
      "Dedicated priority guidance for UAE tourist, visit, and business travel visa applications with clear checklist review.",
    documentationGuidance: [
      "Valid passport copy with minimum 6 months validity",
      "Recent passport-size colour photograph on white background",
      "Confirmed travel itinerary & stay details review",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like visa assistance and documentation guidance for a Dubai Visa.",
  },
  {
    id: "oman-muscat-visa",
    name: "Oman (Muscat) Visa",
    region: "Middle East",
    image: "/images/visa-oman.jpg",
    imageAlt: "Scenic Mutrah coastline and Muscat coastal mountains in Oman",
    description:
      "Structured visa application support for short-stay tourist, family visit, and business travel to Oman and Muscat.",
    documentationGuidance: [
      "Passport bio-page scan & validity verification",
      "Passport photograph meeting Oman e-Visa specifications",
      "Travel itinerary and accommodation documentation check",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about Oman (Muscat) Visa assistance.",
  },
  {
    id: "schengen-visa",
    name: "Schengen Visa",
    region: "Europe & UK",
    image: "/images/visa-schengen.jpg",
    imageAlt: "European capital twilight skyline along the Seine River in Paris",
    description:
      "End-to-end documentation preparation and appointment guidance for European Schengen member countries.",
    documentationGuidance: [
      "Detailed day-by-day Europe itinerary & cover letter support",
      "Financial statements, ITR, and employment proof organization",
      "Travel medical insurance & accommodation confirmation review",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like guidance and documentation assistance for a Schengen Visa.",
  },
  {
    id: "usa-visa",
    name: "USA Visa",
    region: "Americas & Pacific",
    image: "/images/visa-usa.jpg",
    imageAlt: "Manhattan skyline in New York City at golden dusk",
    description:
      "Application form guidance (DS-160 support) and documentation organization for US visitor and business travel.",
    documentationGuidance: [
      "DS-160 form accuracy check & travel history review",
      "Financial, employment, or business invitation document file",
      "Interview appointment preparation & document checklist",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance with a USA Visa application.",
  },
  {
    id: "uk-visa",
    name: "UK Visa",
    region: "Europe & UK",
    image: "/images/visa-uk.jpg",
    imageAlt: "Big Ben and Westminster Bridge along the River Thames in London at twilight",
    description:
      "Comprehensive document structuring and application assistance for UK Standard Visitor and business visits.",
    documentationGuidance: [
      "Bank statement, income, and ties-to-home-country file check",
      "Accommodation, sponsor letter, or hotel itinerary verification",
      "Biometric appointment documentation checklist",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance with a UK Visa application.",
  },
  {
    id: "canada-visa",
    name: "Canada Visa",
    region: "Americas & Pacific",
    image: "/images/visa-canada.jpg",
    imageAlt: "Toronto waterfront skyline and CN Tower overlooking Lake Ontario",
    description:
      "Organized documentation support for Canadian visitor, family visit, and business visa submissions.",
    documentationGuidance: [
      "Purpose-of-travel letter & itinerary documentation review",
      "Financial solvency, employment, and property ties checklist",
      "Family information & biometric preparation guidance",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance with a Canada Visa application.",
  },
  {
    id: "australia-visa",
    name: "Australia Visa",
    region: "Americas & Pacific",
    image: "/images/visa-australia.jpg",
    imageAlt: "Sydney Opera House and Harbour Bridge at sunset in Australia",
    description:
      "Step-by-step assistance with Australian visitor visa application forms and supporting evidence review.",
    documentationGuidance: [
      "Identity, passport, and travel history compilation",
      "Financial capacity, employment leave, or business proof",
      "Health & character declaration checklist guidance",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance with an Australia Visa application.",
  },
  {
    id: "russia-visa",
    name: "Russia Visa",
    region: "Global",
    image: "/images/visa-russia.jpg",
    imageAlt: "Saint Basil's Cathedral and Red Square illuminated at twilight in Moscow",
    description:
      "Clear documentation guidance for Russia tourist and business visa applications, e-Visa eligibility, and checklists.",
    documentationGuidance: [
      "Passport validity check & compliant digital photograph",
      "Tourist confirmation / invitation document guidance",
      "Travel itinerary and insurance requirement verification",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance with a Russia Visa application.",
  },
  {
    id: "other-international-visas",
    name: "Other International Visas",
    region: "Global",
    image: "/images/visa-global.jpg",
    imageAlt: "Modern international airport departure lounge overlooking global aircraft gates",
    description:
      "Tailored visa application guidance and document checklists for Asia, Middle East, Africa, and global destinations.",
    documentationGuidance: [
      "Country-specific entry & e-Visa documentation assessment",
      "Application form review and supporting record organization",
      "Pre-departure flight & accommodation alignment check",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about visa assistance for an international destination.",
  },
];

export const FLIGHT_HIGHLIGHTS = [
  {
    title: "Domestic Flight Ticketing",
    description: "Assistance with major domestic routes across India with transparent fare options.",
  },
  {
    title: "International Flight Ticketing",
    description: "Global route planning across Middle East, Europe, North America, and Asia-Pacific.",
  },
  {
    title: "One-Way Flight Booking",
    description: "Dedicated fare search assistance for single-leg, student, and relocation departures.",
  },
  {
    title: "Round-Trip Flight Booking",
    description: "Coordinated return itineraries aligned with your visa dates and travel plans.",
  },
  {
    title: "Flight Booking Enquiries",
    description: "Personalized itinerary options shared promptly via WhatsApp before booking.",
  },
] as const;

export const DUBAI_SETUP_SERVICES: DubaiSetupService[] = [
  {
    id: "new-company-formation",
    title: "New Company Formation",
    description:
      "Structured guidance to help founders understand entity options, activity selection, and initial setup steps in Dubai.",
    highlights: ["Business structure overview", "Activity alignment", "Step-by-step roadmap"],
    iconName: "Building2",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like consultation on New Company Formation in Dubai.",
  },
  {
    id: "free-zone-setup",
    title: "Free Zone Company Setup",
    description:
      "Assistance exploring UAE Free Zone jurisdictions tailored to consulting, e-commerce, trading, and international services.",
    highlights: ["Jurisdiction comparison", "Document preparation", "Desk & flexi-office guidance"],
    iconName: "Landmark",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like information about Free Zone Company Setup in Dubai.",
  },
  {
    id: "mainland-setup",
    title: "Mainland Company Setup",
    description:
      "Guidance on Mainland business setup options for ventures planning direct operations across the UAE local market.",
    highlights: ["Entity & activity checklist", "Registration workflow", "Setup coordination"],
    iconName: "Briefcase",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like information about Mainland Company Setup in Dubai.",
  },
  {
    id: "business-registration",
    title: "Business Registration Assistance",
    description:
      "Organized support for trade name reservation preparation, initial paperwork, and registration file compilation.",
    highlights: ["Name reservation checklist", "Shareholder KYC prep", "Application tracking"],
    iconName: "FileText",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I need assistance with Dubai Business Registration paperwork.",
  },
  {
    id: "documentation-guidance",
    title: "Documentation Guidance",
    description:
      "Thorough review of passport copies, proof of address, business plans, and required corporate formation records.",
    highlights: ["KYC document check", "Attestation guidance", "Submission readiness"],
    iconName: "FolderCheck",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I need Documentation Guidance for a Dubai company setup.",
  },
  {
    id: "setup-consultation",
    title: "Business Setup Consultation",
    description:
      "One-on-one consultation from our Dwarka office or WhatsApp to map your business goals before committing.",
    highlights: ["Requirement assessment", "Cost structure briefing", "Dedicated coordinator"],
    iconName: "Compass",
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to book a Dubai Business Setup Consultation.",
  },
];

export const STUDENT_VISA_DESTINATIONS: StudentVisaDestination[] = [
  {
    id: "canada-student",
    country: "Canada",
    title: "Canada Student Visa",
    image: "/images/student-canada.jpg",
    imageAlt: "Historic stone facade of a Canadian university campus",
    description:
      "Study permit documentation assistance covering offer letter organization, financial proofs, and SOP checklist guidance.",
    guidancePoints: [
      "LOA & tuition fee receipt file structuring",
      "Financial & GIC documentation checklist",
      "Biometrics & travel itinerary support",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like guidance for a Canada Student Visa.",
  },
  {
    id: "uk-student",
    country: "United Kingdom",
    title: "UK Student Visa",
    image: "/images/student-uk.jpg",
    imageAlt: "Classic sandstone quadrangle of a historic UK university",
    description:
      "Dedicated support for UK Student Route visa paperwork, CAS verification checklists, and financial maintenance documents.",
    guidancePoints: [
      "CAS letter & academic transcript organization",
      "Bank balance & sponsor documentation review",
      "Pre-departure flight & accommodation options",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like guidance for a UK Student Visa.",
  },
  {
    id: "australia-student",
    country: "Australia",
    title: "Australia Student Visa",
    image: "/images/student-australia.jpg",
    imageAlt: "University of Sydney sandstone quadrangle and manicured lawn in Australia",
    description:
      "Structured assistance for Australian Subclass 500 student visa documentation, CoE review, and OSHC checklist guidance.",
    guidancePoints: [
      "Confirmation of Enrolment (CoE) file review",
      "Genuine Student & financial support checklist",
      "OSHC & medical appointment readiness",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like guidance for an Australia Student Visa.",
  },
  {
    id: "usa-student",
    country: "United States",
    title: "USA Student Visa",
    image: "/images/student-usa.jpg",
    imageAlt: "Red-brick Ivy League university library steps and columns in the USA",
    description:
      "Application assistance for F-1 student visa preparation including I-20 document review, DS-160 support, and SEVIS checklist.",
    guidancePoints: [
      "I-20 & SEVIS fee documentation check",
      "DS-160 form accuracy & academic file review",
      "Financial affidavit & interview folder organization",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like guidance for a USA Student Visa.",
  },
  {
    id: "other-student",
    country: "Global Destinations",
    title: "Other International Student Visa Assistance",
    image: "/images/student-global.jpg",
    imageAlt: "Contemporary European university building and sunlit campus plaza",
    description:
      "Student visa guidance for Ireland, Germany, France, New Zealand, UAE, and other international study destinations.",
    guidancePoints: [
      "Destination-specific visa document checklists",
      "Blocked account / financial proof organization",
      "Student airfare & one-way ticketing assistance",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like assistance for an International Student Visa.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Multiple International Visa Categories",
    description:
      "Guidance across Gulf, European Schengen, North American, UK, Australian, and global travel visas.",
    iconName: "Globe2",
  },
  {
    title: "Domestic and International Flight Ticketing",
    description:
      "Personalized flight itinerary planning and fare enquiries for both one-way and round-trip journeys.",
    iconName: "PlaneTakeoff",
  },
  {
    title: "Dubai Business Setup Assistance",
    description:
      "Dedicated support for Mainland and Free Zone company formation, registration, and corporate paperwork.",
    iconName: "Building2",
  },
  {
    title: "Student Visa Guidance",
    description:
      "Clear documentation assistance for aspiring students heading to Canada, UK, Australia, USA, and beyond.",
    iconName: "GraduationCap",
  },
  {
    title: "Documentation Assistance",
    description:
      "Methodical checklists and file organization tailored to each destination and application category.",
    iconName: "ClipboardCheck",
  },
  {
    title: "Dedicated Customer Support",
    description:
      "Direct WhatsApp coordination and in-person consultation from our Dwarka, Delhi office.",
    iconName: "MessageSquareHeart",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Contact Royal Wings",
    description:
      "Reach out directly via WhatsApp or visit our office at Dwarka, Metro Pillar No. 815, Delhi.",
  },
  {
    step: "02",
    title: "Share Your Travel or Business Requirements",
    description:
      "Tell us your destination, travel dates, study plans, or Dubai company setup goals.",
  },
  {
    step: "03",
    title: "Receive Consultation and Documentation Guidance",
    description:
      "Get a tailored document checklist, itinerary options, or setup structure briefing.",
  },
  {
    step: "04",
    title: "Proceed With the Relevant Application or Booking",
    description:
      "Move forward confidently with organized paperwork, ticket options, and responsive support.",
  },
] as const;

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "saudi-hajj-umrah-package",
    name: "Hajj & Umrah Visa Package (Saudi Arabia)",
    category: "International",
    regionLabel: "Top Preference • Makkah • Madinah • Jeddah",
    image: "/images/package-umrah.jpg",
    imageAlt: "Al-Masjid an-Nabawi and the Green Dome in Madinah, Saudi Arabia",
    description:
      "End-to-end Hajj & Umrah visa package assistance for Saudi Arabia including pilgrimage documentation, round-trip flights, hotel stays, and local transfers.",
    highlights: [
      "Saudi Hajj & Umrah visa & checklist guidance",
      "Makkah & Madinah hotels with ground transfers",
      "Round-trip international flight coordination",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about your Saudi Arabia Hajj & Umrah Visa Package.",
  },
  {
    id: "dubai-package",
    name: "Dubai Tour & Visa Package",
    category: "International",
    regionLabel: "2nd Priority • Dubai • Abu Dhabi • Desert Safari",
    image: "/images/package-dubai.jpg",
    imageAlt: "Sunset over Jumeirah Beach and Burj Al Arab in Dubai, UAE",
    description:
      "Complete Dubai holiday and visit packages pairing UAE visa assistance with curated hotel stays, airport transfers, and city sightseeing.",
    highlights: [
      "Dubai tourist visa & return flight coordination",
      "Downtown, Marina & Burj Al Arab area hotel options",
      "Desert Safari, Marina Dhow & city tour plans",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about a Dubai Tour & Visa Package.",
  },
  {
    id: "thailand-package",
    name: "Thailand Tour Package",
    category: "International",
    regionLabel: "Bangkok • Pattaya • Phuket • Krabi",
    image: "/images/package-thailand.jpg",
    imageAlt: "Turquoise waters and limestone cliffs with traditional longtail boats in Thailand",
    description:
      "Tailored Thailand holiday packages covering beach escapes, island hopping, city stays, airport transfers, and flight coordination.",
    highlights: [
      "Bangkok & Pattaya or Phuket & Krabi options",
      "Hotel stays, airport transfers & sightseeing support",
      "Flight ticketing & entry guidance included",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about a Thailand Tour Package.",
  },
  {
    id: "kashmir-package",
    name: "Kashmir Tour Package",
    category: "Domestic",
    regionLabel: "Srinagar • Gulmarg • Pahalgam • Sonamarg",
    image: "/images/package-kashmir.jpg",
    imageAlt: "Shikara boats gliding on Dal Lake with snow-covered Himalayan peaks in Kashmir",
    description:
      "Scenic domestic Kashmir itineraries featuring Dal Lake houseboats, mountain valleys, family stays, and seamless Delhi travel coordination.",
    highlights: [
      "Srinagar houseboats, Gulmarg & Pahalgam circuits",
      "Private cab transfers & curated hotel stays",
      "Domestic flight or rail assistance from Delhi",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about a Kashmir Domestic Tour Package.",
  },
  {
    id: "manali-package",
    name: "Manali Tour Package",
    category: "Domestic",
    regionLabel: "Manali • Solang Valley • Atal Tunnel • Kullu",
    image: "/images/package-manali.jpg",
    imageAlt: "Lush pine hills and Himalayan valley views in Manali, Himachal Pradesh",
    description:
      "Refreshing Himachal getaways to Manali and Solang Valley tailored for families, couples, and weekend mountain travelers.",
    highlights: [
      "Solang Valley, Rohtang & Kasol route options",
      "Volvo, cab, or domestic flight travel planning",
      "Handpicked mountain resorts & local sightseeing",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about a Manali Domestic Tour Package.",
  },
  {
    id: "goa-package",
    name: "Goa Tour Package",
    category: "Domestic",
    regionLabel: "North Goa • South Goa • Coastal Resorts",
    image: "/images/package-goa.jpg",
    imageAlt: "Golden coastline and coastal beach view in Goa, India",
    description:
      "Relaxing North and South Goa holiday packages with beach resorts, airport transfers, sightseeing plans, and domestic flight options.",
    highlights: [
      "North Goa beaches & peaceful South Goa stays",
      "Domestic round-trip flights & airport transfers",
      "Flexible couple, family & group itineraries",
    ],
    whatsappMessage:
      "Hello Royal Wings Tour and Travels, I would like to enquire about a Goa Domestic Tour Package.",
  },
];
