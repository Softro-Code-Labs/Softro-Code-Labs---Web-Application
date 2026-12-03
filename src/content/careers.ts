import type { Lang } from "@/i18n";

type JobCopy = {
  title: string;
  location: string;
  commission: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
};

type Opening = {
  id: string;
  poster?: { src: string; width: number; height: number };
  copy: Record<Lang, JobCopy>;
};

export const careersCopy = {
  en: {
    title: "Careers",
    heading: "Work with us",
    lead: "Explore open roles at Softro Code Labs.",
    empty: "There are no open roles right now.",
    responsibilities: "Key responsibilities",
    qualifications: "What we’re looking for",
    benefits: "What we offer",
    apply: "Email your CV",
    application: "Send your CV to",
  },
  si: {
    title: "රැකියා",
    heading: "අප සමඟ වැඩ කරන්න",
    lead: "Softro Code Labs හි රැකියා අවස්ථා බලන්න.",
    empty: "දැනට රැකියා පුරප්පාඩු නොමැත.",
    responsibilities: "ප්‍රධාන වගකීම්",
    qualifications: "අප අපේක්ෂා කරන සුදුසුකම්",
    benefits: "අපෙන් ඔබට",
    apply: "CV එක ඊමේල් කරන්න",
    application: "ඔබේ CV එක යවන්න",
  },
};

// Add one entry per open role and remove it when applications close.
export const openings: Opening[] = [
  {
    id: "it-sales-executive",
    poster: { src: "/careers/it-sales-executive.webp", width: 1254, height: 1254 },
    copy: {
      en: {
        title: "IT Sales Executive",
        location: "Sri Lanka · Field sales",
        commission: "16% commission on eligible project sales",
        summary: "Join our sales team and help businesses across Sri Lanka find the right digital solutions. We’re looking for motivated people who enjoy meeting clients, building relationships, and working toward sales targets.",
        responsibilities: [
          "Identify potential clients and new business opportunities.",
          "Visit businesses and introduce our software solutions.",
          "Understand client requirements and recommend suitable solutions.",
          "Prepare quotations and invoices in our CRM system, subject to approval.",
          "Follow up with prospective clients and close sales.",
          "Build and maintain strong client relationships.",
        ],
        qualifications: [
          "Excellent communication and negotiation skills.",
          "Confidence in meeting business owners and decision-makers.",
          "A self-motivated, target-oriented approach.",
          "Basic knowledge of IT and software solutions.",
          "Previous sales experience is an advantage.",
        ],
        benefits: [
          "Performance-based earning opportunities.",
          "CRM tools to manage clients and sales.",
          "Support from the technical and sales teams.",
          "Opportunities for professional growth.",
        ],
      },
      si: {
        title: "තොරතුරු තාක්ෂණ අලෙවි විධායක",
        location: "ශ්‍රී ලංකාව · ක්ෂේත්‍ර අලෙවිය",
        commission: "සුදුසු ව්‍යාපෘති අලෙවි සඳහා 16%ක කොමිස් මුදලක්",
        summary: "අපගේ අලෙවි කණ්ඩායමට එක් වී ශ්‍රී ලංකාව පුරා ව්‍යාපාරවලට ගැළපෙන ඩිජිටල් විසඳුම් සොයා ගැනීමට උදව් කරන්න. ගනුදෙනුකරුවන් හමුවීමට, ව්‍යාපාරික සබඳතා ගොඩනැගීමට සහ අලෙවි ඉලක්ක කරා වැඩ කිරීමට කැමති අය අපි සොයන්නෙමු.",
        responsibilities: [
          "අනාගත ගනුදෙනුකරුවන් සහ නව ව්‍යාපාරික අවස්ථා හඳුනා ගැනීම.",
          "ව්‍යාපාර වෙත ගොස් අපගේ මෘදුකාංග විසඳුම් හඳුන්වා දීම.",
          "ගනුදෙනුකරුවන්ගේ අවශ්‍යතා තේරුම් ගෙන ගැළපෙන විසඳුම් නිර්දේශ කිරීම.",
          "අනුමැතියට යටත්ව CRM පද්ධතියෙන් මිල ගණන් සහ ඉන්වොයිසි සකස් කිරීම.",
          "අනාගත ගනුදෙනුකරුවන් සමඟ පසු විපරම් කර අලෙවි ගනුදෙනු සම්පූර්ණ කිරීම.",
          "ගනුදෙනුකරුවන් සමඟ ශක්තිමත් සබඳතා ගොඩනඟා පවත්වා ගැනීම.",
        ],
        qualifications: [
          "විශිෂ්ට සන්නිවේදන සහ සාකච්ඡා කුසලතා.",
          "ව්‍යාපාර හිමියන් සහ තීරණ ගන්නා පුද්ගලයන් හමුවීමට විශ්වාසය.",
          "ස්වයං උනන්දුවෙන් ඉලක්ක කරා වැඩ කිරීමේ හැකියාව.",
          "තොරතුරු තාක්ෂණය සහ මෘදුකාංග විසඳුම් පිළිබඳ මූලික දැනුම.",
          "පෙර අලෙවි පළපුරුද්ද අමතර වාසියකි.",
        ],
        benefits: [
          "කාර්ය සාධනය මත ආදායම් උපයා ගැනීමේ අවස්ථා.",
          "ගනුදෙනුකරුවන් සහ අලෙවි කටයුතු කළමනාකරණයට CRM මෙවලම්.",
          "තාක්ෂණික සහ අලෙවි කණ්ඩායම්වල සහාය.",
          "වෘත්තීය දියුණුවට අවස්ථා.",
        ],
      },
    },
  },
];
