import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords?: string;
  pageType?: "website" | "article" | "medical";
}

export default function SEOHead({
  title,
  description,
  canonicalUrl,
  keywords = "General Physician in Indore, Best Physician in Indore, Family Doctor in Indore, Dr Raj Kumar Gallani, Gallani Clinic, General Physician near Sapna Sangeeta, Doctor in Snehnagar Indore, Family Physician Indore",
  pageType = "medical"
}: SEOHeadProps) {
  useEffect(() => {
    // 1. Update Title
    document.title = `${title} | Dr. Raj Kumar Gallani - Gallani Clinic Indore`;

    // 2. Helper to manage meta tags
    const setMetaTag = (attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 3. Helper to manage link tags
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", rel);
        document.head.appendChild(element);
      }
      element.setAttribute("href", href);
    };

    // 4. Update standard meta tags
    setMetaTag("name", "description", description);
    setMetaTag("name", "keywords", keywords);
    setMetaTag("name", "author", "Dr. Raj Kumar Gallani");
    setMetaTag("name", "robots", "index, follow");

    // 5. Update Open Graph (OG) tags
    setMetaTag("property", "og:title", `${title} | Gallani Clinic Indore`);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", pageType === "medical" ? "business.medical" : "website");
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:site_name", "Gallani Clinic");
    setMetaTag("property", "og:image", "https://picsum.photos/seed/gallani-clinic/1200/630");

    // 6. Update Twitter Card tags
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", `${title} | Gallani Clinic`);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", "https://picsum.photos/seed/gallani-clinic/1200/630");

    // 7. Update Canonical URL
    setLinkTag("canonical", canonicalUrl);

    // 8. Inject JSON-LD Schema
    const schemaId = "gallani-clinic-schema-jsonld";
    let schemaScript = document.getElementById(schemaId) as HTMLScriptElement;
    if (schemaScript) {
      schemaScript.remove();
    }

    schemaScript = document.createElement("script");
    schemaScript.id = schemaId;
    schemaScript.type = "application/ld+json";

    // Doctor & Clinic Schema Combo
    const doctorSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalClinic",
          "@id": `${canonicalUrl}#clinic`,
          "name": "Gallani Clinic",
          "description": "Gallani Clinic is a premium healthcare clinic in Indore led by Dr. Raj Kumar Gallani with 31+ years of experience in general medicine.",
          "url": canonicalUrl,
          "telephone": "+91-731-491-1280",
          "logo": "https://picsum.photos/seed/gallani-logo/400/400",
          "image": "https://picsum.photos/seed/gallani-clinic/800/600",
          "priceRange": "$$",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "30-A, Sarvodaya Nagar, Loha Mandi Road, Sapna Sangeeta Road, Near New Ganesh Bakery, Opposite Sadhu Vaswani Garden, Snehnagar",
            "addressLocality": "Indore",
            "addressRegion": "Madhya Pradesh",
            "postalCode": "452001",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "22.7013",
            "longitude": "75.8718"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "10:00",
              "closes": "14:30"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "18:00",
              "closes": "21:30"
            }
          ],
          "paymentAccepted": "Cash, UPI",
          "sameAs": []
        },
        {
          "@type": "Physician",
          "@id": `${canonicalUrl}#doctor`,
          "name": "Dr. Raj Kumar Gallani",
          "alternateName": "Dr. R.K. Gallani",
          "medicalSpecialty": "GeneralPhysician",
          "telephone": "+91-731-491-1280",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "30-A, Sarvodaya Nagar, Loha Mandi Road, Sapna Sangeeta Road, Snehnagar",
            "addressLocality": "Indore",
            "addressRegion": "Madhya Pradesh",
            "postalCode": "452001",
            "addressCountry": "IN"
          },
          "worksFor": {
            "@type": "MedicalClinic",
            "@id": `${canonicalUrl}#clinic`
          },
          "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "Madhya Pradesh Medical Council"
          },
          "knowsAbout": ["General Consultation", "Family Health Care", "Diabetes Management", "Blood Pressure Management", "Asthma & COPD"],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "371"
          }
        }
      ]
    };

    schemaScript.textContent = JSON.stringify(doctorSchema);
    document.head.appendChild(schemaScript);

    return () => {
      // Cleanup schema on unmount to avoid duplication when swapping pages
      const scriptToClean = document.getElementById(schemaId);
      if (scriptToClean) {
        scriptToClean.remove();
      }
    };
  }, [title, description, canonicalUrl, keywords, pageType]);

  return null;
}
