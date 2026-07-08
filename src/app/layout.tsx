import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-dm-sans",
  preload: true,
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-serif",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B1E3D",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.smilestudio.in"),
  title: {
    default: "Smile Studio | Best Dental Clinic in Navi Mumbai | Dr. Alex Patel",
    template: "%s | Smile Studio Navi Mumbai",
  },
  description:
    "Smile Studio is Navi Mumbai's top-rated dental clinic at Silver Square Mall, Greenfield Avenue. Expert root canal treatment, dental extraction, scaling & oral care by Dr. Alex Patel. Rated 5.0★ by 146 patients. Open daily 11AM–9PM. Call: +91 98765 43210.",
  keywords: [
    "dental clinic Navi Mumbai",
    "best dentist Navi Mumbai",
    "dental clinic Silver Square Mall",
    "root canal treatment Navi Mumbai",
    "teeth scaling Navi Mumbai",
    "dental extraction Navi Mumbai",
    "dentist Sector 7 Navi Mumbai",
    "dental care Greenfield Avenue",
    "wisdom tooth removal Navi Mumbai",
    "Dr Alex Patel dentist Navi Mumbai",
    "affordable dentist Navi Mumbai",
    "dental clinic near Vashi",
    "oral health clinic Navi Mumbai",
    "painless root canal Navi Mumbai",
  ],
  authors: [{ name: "Smile Studio" }],
  creator: "Smile Studio",
  publisher: "Smile Studio",
  formatDetection: { telephone: true, address: true },
  openGraph: {
    title: "Smile Studio | Best Dental Clinic in Navi Mumbai",
    description:
      "Expert dental care at Silver Square Mall, Greenfield Avenue, Navi Mumbai. Root canal, extraction, scaling & more by Dr. Alex Patel. Rated 5.0★ (146 reviews). Open daily 11AM–9PM.",
    url: "https://www.smilestudio.in",
    siteName: "Smile Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Smile Studio – Best Dental Clinic in Navi Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smile Studio | Best Dental Clinic in Navi Mumbai",
    description:
      "Expert dental care at Silver Square Mall, Navi Mumbai. Rated 5.0★ (146 reviews). Root canal, extraction, scaling & more. Call: +91 98765 43210",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.smilestudio.in",
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "health",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
  name: "Smile Studio",
  alternateName: ["Smile Studio Navi Mumbai", "Smile Studio Dental"],
  description:
    "Top-rated dental clinic in Navi Mumbai providing expert root canal treatment, dental extraction, scaling, cavity filling and comprehensive oral health care. Led by experienced dentist Dr. Alex Patel.",
  image: [
    "https://www.smilestudio.in/og-image.jpg",
    "https://www.smilestudio.in/clinic-interior.jpg",
  ],
  logo: "https://www.smilestudio.in/logo.png",
  telephone: "+919876543210",
  email: "contact@smilestudio.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 45, Silver Square Mall, Greenfield Avenue, Sector 7",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400614",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "22.609",
    longitude: "88.494",
  },
  hasMap: "https://maps.google.com/?cid=smile-studio-navi-mumbai",
  url: "https://www.smilestudio.in",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "11:00",
    closes: "21:00",
  },
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Card, UPI, Net Banking",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "146",
    reviewCount: "146",
  },
  medicalSpecialty: "Dentistry",
  availableService: [
    { "@type": "MedicalProcedure", name: "Root Canal Treatment", procedureType: "Endodontics" },
    { "@type": "MedicalProcedure", name: "Dental Extraction", procedureType: "Oral Surgery" },
    { "@type": "MedicalProcedure", name: "Teeth Scaling and Cleaning", procedureType: "Periodontics" },
    { "@type": "MedicalProcedure", name: "Cavity Filling", procedureType: "Restorative Dentistry" },
    { "@type": "MedicalProcedure", name: "Wisdom Tooth Removal", procedureType: "Oral Surgery" },
    { "@type": "MedicalProcedure", name: "Dental Consultation", procedureType: "Diagnostic" },
    { "@type": "MedicalProcedure", name: "Dental X-Ray", procedureType: "Diagnostic" },
    { "@type": "MedicalProcedure", name: "Preventive Dental Care", procedureType: "Preventive" },
  ],
  member: {
    "@type": "Person",
    name: "Dr. Alex Patel",
    jobTitle: "Dental Surgeon",
    worksFor: { "@type": "MedicalOrganization", name: "Smile Studio" },
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "LGBTQ+ Friendly", value: true },
    { "@type": "LocationFeatureSpecification", name: "Modern Equipment", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wheelchair Accessible", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioned", value: true },
  ],
  areaServed: [
    { "@type": "City", name: "New Town" },
    { "@type": "City", name: "Rajarhat" },
    { "@type": "City", name: "Salt Lake" },
    { "@type": "City", name: "Kolkata" },
  ],
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sushpa Das" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "I had an acute episode of toothache. The doctor checked my X-ray and fixed the problem in the next appointment. Amazing doctor! Dr. Alex Patel is very skilled at his job.",
      datePublished: "2022-03-01",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Abhishek Singh" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Dr. Alex Patel is a very kind and helpful doctor with the qualities of a good listener. My treatment was seamless, almost painless.",
      datePublished: "2022-03-01",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sangita Das" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "The entire experience was amazing. The doctor's behaviour is very good. I would recommend Smile Studio to everyone.",
      datePublished: "2020-03-01",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifDisplay.variable} ${playfair.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="geo.region" content="IN-WB" />
        <meta name="geo.placename" content="New Town, Kolkata" />
        <meta name="geo.position" content="22.609;88.494" />
        <meta name="ICBM" content="22.609, 88.494" />
      </head>
      {/*
        ⚠️  CRITICAL: Do NOT use overflow-x-clip / overflow-x-hidden / overflow-hidden
            on <body> or any ancestor of the navbar. Any overflow property other than
            "visible" creates a new scroll container and silently breaks position:sticky.
            Horizontal overflow is instead handled per-section with overflow-x:clip on
            individual section elements, or via the wrapper div below.
      */}
      <body className="antialiased flex flex-col min-h-screen">
        {/*
          This wrapper clips horizontal overflow without being a scroll container.
          We use CSS isolation rather than overflow on body.
        */}
        <div
          style={{
            /* clip-path creates a stacking context but does NOT create a scroll
               container, so sticky positioning inside still works correctly.    */
            clipPath: "inset(0 0 0 0)",
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
          }}
        >
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}