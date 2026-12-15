// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "flood-solutions-inc",
  displayName: "Flood and Fire Solutions",
  shortName: "Flood and Fire Solutions",
  legalName: "Flood Solutions inc",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "Flood and Fire Solutions - 24/7 Emergency Water & Fire Damage Restoration, Sewage Cleanup",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Flood and Fire Solutions - 24/7 Emergency Water & Fire Damage Restoration, Sewage Cleanup",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "floodsolutionsinc.com",
  canonicalUrl: "https://floodsolutionsinc.com",
  phone: "(586) 580-0197",
  phoneRaw: "+15865800197",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(586) 331-6706",
  trackingPhoneRaw: "+15863316706",
  email: "",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "1996",
  primaryCity: "Macomb",
  primaryState: "MI",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Macomb, MI & Metro Detroit",
  serviceRegionDetail: "Sterling Heights, Warren, Clinton Township, Troy, Rochester Hills, Shelby Township, Utica, Chesterfield",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Ira Township",
  addressState: "MI",
  streetAddress: "10153 Marine City Highway",
  postalCode: "48023",
  lat: "",
  lng: "",
  placeId: "ChIJF_GiDO_gJIgR1VZPHRihQr4",
  googleCid: "",
  imagesBase: "https://images.floodsolutionsinc.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-56Z2GHZYLK",
  clarityProjectId: "zlbiztt91n",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["R270551"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "IICRC WRT (Water)", "IICRC AMRT (Mold)", "EPA Lead-Safe Certified Firm", "IICRC FSRT (Fire & Smoke)", "IICRC ASD (Structural Drying)"] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1789143868981/site-gallery/411146c64eff14e81ac7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1789143868981/site-gallery/411451c066f8f3b53c61.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1789143868981/site-gallery/f90fca36ed59c32dc5fe.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/floodsolutions", "https://maps.google.com/maps?cid=13709697340612237013", "https://www.yelp.com/biz/michigan-fire-and-flood-clinton-township", "https://www.bing.com/maps?ss=ypid.YN609FC1D4654981F4", "https://homeguide.com/mi/sterling-heights/water-damage-restoration/flood-and-fire-solutions-IkQQlJFBK"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "R270551", "state": "MI", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "number": "93409", "authority": "IICRC", "holder": "company"}, {"name": "EPA Lead-Safe Certified Firm", "kind": "certification", "number": "NAT-68704-3", "authority": "EPA", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in MI (#R270551)"}, {"text": "IICRC-certified technicians (WRT, AMRT, FSRT, ASD)"}, {"text": "IICRC Certified Firm (#93409)"}, {"text": "EPA Lead-Safe Certified Firm (#NAT-68704-3)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.5",
  gbpReviewCount: "34",
  gbpReviews: [
    { author: "Donna", rating: 5, text: "This company gets no less than 150% A+ rating. This was a 2nd flood remediation because the first (24 Hour Flood Pros/Strong Restoration) failed us. They took our money and left mold in the basement. Will Clark and his two helpers Will and Joe were on time every day, were extremely professional and…", when: "October 2026" },
    { author: "Lisa", rating: 4, text: "Staff that visited my home for Mold Restoration process were respectful in every aspect to include my need for less as possible demolition. Both (Will & Stephanie) shared procedures that would be taken, monitored progression daily & ensured I was pleased with the services provided.", when: "July 2026" },
    { author: "Craig", rating: 5, text: "Did great job in clean up and sanitation", when: "July 2026" },
    { author: "Angela", rating: 5, text: "I have utilized Flood and Fire solutions twice for my home. I would highly recommend them and will always use them for any needs in the future if I unfortunately have the need. Crew worked very hard, efficiently, and professionally. Luis and his crew were very impressive and take pride in what they…", when: "February 2026" },
    { author: "Sandy", rating: 5, text: "Louis was very knowledgeable and helpful with the process. Would definitely recommend Flood and Fire solutions.", when: "December 2025" },
    { author: "Chuck", rating: 5, text: "Very knowledgeable and friendly employees. I had a flooded crawl space that I couldn't take care of myself. But Louis and his crew talked me through the whole process and then finished the job quickly and thoroughly.", when: "October 2025" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Macomb, MI.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Flood and Fire Solutions serves Macomb and the surrounding MI area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
