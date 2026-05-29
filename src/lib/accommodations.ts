import seaview from "@/assets/room-seaview.jpg";
import honeymoon from "@/assets/room-honeymoon.jpg";
import family from "@/assets/room-family.jpg";
import pool from "@/assets/pool.jpg";
import beach from "@/assets/beach.jpg";
import romantic from "@/assets/romantic.jpg";
import aquapark from "@/assets/aquapark.jpg";

export type AccommodationCategory = "room" | "chalet";

export interface Accommodation {
  id: string;
  category: AccommodationCategory;
  nameAr: string;
  nameEn: string;
  image: string;
  pricePerNight: number;
  maxGuests: number;
  maxChildren: number;
  size: string;
  bed: string;
  descriptionAr: string;
  highlights: string[];
}

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: "deluxe-sea-view",
    category: "room",
    nameAr: "غرفة ديلوكس بإطلالة بحر",
    nameEn: "Deluxe Sea View",
    image: seaview,
    pricePerNight: 180,
    maxGuests: 2,
    maxChildren: 1,
    size: "42 م²",
    bed: "سرير كينج",
    descriptionAr: "إطلالة بانورامية على البحر الأحمر مع شرفة خاصة.",
    highlights: ["إطلالة بحر", "شرفة", "ميني بار", "واي فاي"],
  },
  {
    id: "honeymoon-suite",
    category: "room",
    nameAr: "جناح شهر العسل",
    nameEn: "Honeymoon Suite",
    image: honeymoon,
    pricePerNight: 320,
    maxGuests: 2,
    maxChildren: 0,
    size: "65 م²",
    bed: "سرير كينج",
    descriptionAr: "جناح رومانسي مع تراس خاص وإطلالة غروب.",
    highlights: ["مسبح خاص", "تراس", "خدمة بتلر", "سبا"],
  },
  {
    id: "family-suite",
    category: "room",
    nameAr: "جناح عائلي",
    nameEn: "Family Suite",
    image: family,
    pricePerNight: 280,
    maxGuests: 4,
    maxChildren: 2,
    size: "72 م²",
    bed: "كينج + توأم",
    descriptionAr: "غرفتان متصلتان وصالة واسعة بإطلالة بحر.",
    highlights: ["غرفتان", "إطلالة بحر", "مرافق أطفال", "صالة"],
  },
  {
    id: "pool-view-deluxe",
    category: "room",
    nameAr: "ديلوكس بإطلالة المسبح",
    nameEn: "Pool View Deluxe",
    image: pool,
    pricePerNight: 150,
    maxGuests: 2,
    maxChildren: 1,
    size: "38 م²",
    bed: "سرير كينج",
    descriptionAr: "تراس يطل مباشرة على حدائق المسابح.",
    highlights: ["إطلالة مسبح", "تراس", "دش مطري", "واي فاي"],
  },
  {
    id: "beach-chalet",
    category: "chalet",
    nameAr: "شاليه الشاطئ",
    nameEn: "Beach Chalet",
    image: beach,
    pricePerNight: 350,
    maxGuests: 4,
    maxChildren: 2,
    size: "95 م²",
    bed: "غرفتان + صالة",
    descriptionAr: "شاليه على الشاطئ مع مدخل خاص وتراس مطل على الرمال.",
    highlights: ["مدخل شاطئ", "تراس خاص", "مطبخ صغير", "موقف سيارة"],
  },
  {
    id: "garden-chalet",
    category: "chalet",
    nameAr: "شاليه الحديقة",
    nameEn: "Garden Chalet",
    image: pool,
    pricePerNight: 280,
    maxGuests: 4,
    maxChildren: 2,
    size: "80 م²",
    bed: "غرفة نوم + صالة",
    descriptionAr: "هدوء بين الحدائق والمسابح مع شرفة واسعة.",
    highlights: ["حديقة خاصة", "شرفة", "مطبخ", "واي فاي"],
  },
  {
    id: "royal-chalet",
    category: "chalet",
    nameAr: "شاليه رويال",
    nameEn: "Royal Chalet",
    image: romantic,
    pricePerNight: 450,
    maxGuests: 6,
    maxChildren: 2,
    size: "120 م²",
    bed: "3 غرف نوم",
    descriptionAr: "شاليه فاخر للعائلات والمجموعات مع صالة وتراس واسع.",
    highlights: ["3 غرف", "صالة فاخرة", "تراس", "خدمة يومية"],
  },
  {
    id: "family-chalet",
    category: "chalet",
    nameAr: "شاليه العائلة",
    nameEn: "Family Chalet",
    image: aquapark,
    pricePerNight: 380,
    maxGuests: 8,
    maxChildren: 4,
    size: "140 م²",
    bed: "4 غرف نوم",
    descriptionAr: "مساحة واسعة قرب الأكوا بارك — مثالي للعائلات الكبيرة.",
    highlights: ["4 غرف", "قرب الأكوا بارك", "مطبخ كامل", "موقفان"],
  },
];

export function getAccommodation(id: string) {
  return ACCOMMODATIONS.find((a) => a.id === id);
}

export function accommodationsByCategory(category: AccommodationCategory) {
  return ACCOMMODATIONS.filter((a) => a.category === category);
}
