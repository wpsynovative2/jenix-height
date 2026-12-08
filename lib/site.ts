/**
 * Project facts used across the site. Everything here comes from the
 * Jenix Heights brochure; edit this file to update contact details.
 */
export const SITE = {
  name: "Jenix Heights",
  tagline: "Premium living elevated",
  description:
    "Jenix Heights is a 23-storey residential landmark in Mahim West, Mumbai, with studio, 1 BHK and 2 BHK homes and 1+1 Jodi flats, a rooftop pool and café, two minutes from Mahim railway station.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  phones: [
    { display: "+91 99871 77955", tel: "+919987177955" },
    { display: "+91 77386 65389", tel: "+917738665389" },
  ],
  /** WhatsApp number in international format without "+". */
  whatsapp: "919987177955",
  whatsappMessage: "Hi, I'd like to know more about Jenix Heights in Mahim.",

  siteOffice: {
    label: "Site office",
    lines: [
      "Mahim Garden View CHSL, Office no. 3, Building no. 2",
      "Plot no. 482, MM Chotani Road, Mahim",
      "Mumbai 400016",
    ],
    mapQuery: "Mahim Garden View CHSL, MM Chotani Road, Mahim, Mumbai 400016",
  },
  corporateOffice: {
    label: "Corporate office",
    lines: [
      "91, Rangoon Wala Building, 2nd floor, Office no. 18",
      "Mohammed Ali Road",
      "Mumbai 400003",
    ],
  },

  /**
   * MahaRERA registration number. Real-estate advertising in Maharashtra
   * must display it — fill this in before going live.
   */
  reraNumber: process.env.NEXT_PUBLIC_MAHARERA_NUMBER ?? "",
  reraWebsite: "https://maharera.maharashtra.gov.in",

  brochure: {
    href: "/brochure/jenix-heights-brochure.pdf",
    fileName: "Jenix-Heights-Brochure.pdf",
  },

  /** Seconds before the enquiry form opens on its own (once per visit). Set to 0 to disable. */
  autoEnquiryDelaySeconds: 35,
} as const;

export const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.siteOffice.mapQuery)}`;
export const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.siteOffice.mapQuery)}&z=16&output=embed`;

export const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About us" },
  { id: "highlights", label: "Highlights" },
  { id: "amenities", label: "Amenities" },
  { id: "configurations", label: "Configurations" },
  { id: "floor-plans", label: "Floor plans" },
  { id: "connectivity", label: "Connectivity" },
  { id: "contact", label: "Contact" },
] as const;

export const DISCLAIMER =
  "All property images, renderings and maps shown are artistic impressions and are for representation purposes only. The plans, specifications, amenities and facilities are subject to change, modification or amendment without prior notice as may be required by the architects and/or in accordance with the requirements or approvals of the municipal corporation and other concerned authorities. All amenities and facilities are subject to the approval of the relevant authorities. The developer does not warrant or assume any legal liability or responsibility for the accuracy or completeness of the information contained herein.";
