// Central source of truth for clinic details.
// Update here and it propagates across every page.

export const clinic = {
  name: "Naivedhyam Laparoscopic Clinic",
  doctorName: "Dr. Shubham Gupta",
  credentials: "MBBS, MS",
  specialty: "General, Laparoscopic & Laser Surgery",
  tagline: "Precise, minimally invasive surgical care in Gwalior",
  phonePrimary: "+918692963804",
  phonePrimaryDisplay: "+91 86929 63804",
  phoneSecondary: "+919406817564",
  phoneSecondaryDisplay: "+91 94068 17564",
  email: "dr.shubhamgvmc@gmail.com",
  address: {
    line1: "True Health Polyclinic, Hospital Road",
    line2: "Near Old Parivaar Hospital, Lalitpur Colony, Lashkar",
    city: "Gwalior, Madhya Pradesh 474002",
    full: "True Health Polyclinic, Hospital Road, Near Old Parivaar Hospital, Lalitpur Colony, Lashkar, Gwalior, Madhya Pradesh 474002",
  },
  mapsEmbedSrc:
    "https://www.google.com/maps?q=26.1962589,78.1604399&hl=en&z=16&output=embed",
  mapsLinkOut:
    "https://www.google.com/maps/search/?api=1&query=26.1962589,78.1604399&query_place_id=0x3976c5e7940e3021:0x34cb7cf40fc2171e",
  hours: [
    { day: "Monday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Thursday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Friday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Saturday", time: "10:00 AM – 11:00 AM, 3:00 PM – 4:00 PM" },
    { day: "Sunday", time: "10:00 AM – 11:00 AM (subject to availability)" },
  ],
  social: {
    facebook: "https://facebook.com/drshubhamguptaa",
    instagram: "https://instagram.com/drshubhamlapsurg",
  },
  google: {
    rating: 4.9,
    reviewCount: 373,
    reviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=26.1962589,78.1604399&query_place_id=0x3976c5e7940e3021:0x34cb7cf40fc2171e",
  },
  stats: {
    patientsTreated: "10,000+",
    conditionsTreated: "7+",
  },
  insurance: [
    "Cashless treatment via insurance & TPA services",
    "Ayushman Bharat (PM-JAY) accepted",
  ],
};
