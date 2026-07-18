export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: "General" | "Respiratory" | "Chronic" | "Gastrointestinal" | "Emergency";
}

export interface TestimonialItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  role?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: "Clinic" | "Consultation" | "Equipment";
}

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: string;
  symptoms: string;
  date: string;
  timeSlot: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}
