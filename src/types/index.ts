// ========================================================
// SRI KEERTHI TOURS & TRAVELS — TYPESCRIPT DEFINITIONS
// ========================================================

export type Role = 'admin' | 'customer';

export interface UserRole {
  id: string;
  user_id: string;
  role: Role;
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  phone?: string | null;
  email: string;
  address?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface BusinessSettings {
  id: string;
  company_name: string;
  tagline: string;
  primary_phone: string;
  secondary_phone: string;
  whatsapp_number: string;
  email: string;
  contact_person: string;
  office_address: string;
  working_hours: string;
  instagram_url?: string | null;
  upi_id: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  ifsc_code: string;
  bank_branch: string;
  payment_instructions: string;
  feedback_url: string;
  created_at?: string;
  updated_at?: string;
}

export type VehicleType = 'sedan' | 'suv' | 'innova' | 'crysta' | 'premium';

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  seating: number;
  luggage: number;
  ac: boolean;
  price_per_km: number;
  price_per_day: number;
  rating: number;
  is_available: boolean;
  description: string;
  features: string[];
  terms: string[];
  images: string[];
  created_at?: string;
  updated_at?: string;
}

export interface VehicleImage {
  id: string;
  vehicle_id: string;
  image_url: string;
  is_primary: boolean;
  caption?: string | null;
  created_at?: string;
}

export type TempoSeating = 12 | 17 | 20 | 26;

export interface TempoTraveller {
  id: string;
  name: string;
  seating: TempoSeating;
  ac: boolean;
  luggage: number;
  driver_included: boolean;
  price_per_day: number;
  rating: number;
  is_available: boolean;
  description: string;
  features: string[];
  terms: string[];
  images: string[];
  created_at?: string;
  updated_at?: string;
}

export interface TempoImage {
  id: string;
  tempo_id: string;
  image_url: string;
  is_primary: boolean;
  caption?: string | null;
  created_at?: string;
}

export interface TourItineraryItem {
  day_number: number;
  title: string;
  description: string;
  meals?: string;
  activities?: string[];
}

export interface TourPackageDate {
  id: string;
  tour_id: string;
  start_date: string;
  end_date: string;
  available_seats: number;
  price_override?: number | null;
  is_active: boolean;
}

export interface TourPackage {
  id: string;
  title: string;
  slug: string;
  cover_image: string;
  gallery: string[];
  duration: string;
  starting_price: number;
  destinations: string[];
  rating: number;
  inclusions: string[];
  exclusions: string[];
  itinerary: TourItineraryItem[];
  travel_details: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ServiceType = 'car_rental' | 'tempo_traveller' | 'tour_package';

export type PaymentMethod = 'pay_at_office' | 'bank_transfer' | 'upi_payment' | 'pay_to_driver';

export type PaymentStatus = 
  | 'pending_offline_payment'
  | 'receipt_submitted'
  | 'verified'
  | 'pay_at_office'
  | 'pay_to_driver';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface BookingTraveller {
  id?: string;
  booking_id?: string;
  full_name: string;
  age?: number | null;
  gender?: 'Male' | 'Female' | 'Other' | null;
  id_proof_type?: string | null;
  id_proof_number?: string | null;
}

export interface Booking {
  id: string;
  reference_code: string;
  user_id?: string | null;
  service_type: ServiceType;
  item_id?: string | null;
  item_title: string;
  pickup_location: string;
  destination: string;
  pickup_date: string;
  pickup_time: string;
  return_date: string;
  return_time: string;
  passenger_count: number;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_address?: string | null;
  special_requests?: string | null;
  estimated_amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  booking_status: BookingStatus;
  admin_notes?: string | null;
  created_at: string;
  updated_at?: string;
  payment_receipts?: PaymentReceipt[];
  booking_travellers?: BookingTraveller[];
}

export interface PaymentReceipt {
  id: string;
  booking_id: string;
  storage_path: string;
  uploaded_by?: string | null;
  notes?: string | null;
  created_at: string;
  public_url?: string;
}

export interface Feedback {
  id: string;
  customer_name: string;
  customer_phone?: string | null;
  booking_reference?: string | null;
  service_type: string;
  overall_rating: number;
  driver_rating?: number | null;
  vehicle_rating?: number | null;
  service_rating?: number | null;
  comments: string;
  would_recommend: boolean;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'pending' | 'contacted' | 'resolved';
  admin_notes?: string | null;
  created_at: string;
}

export interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  totalRevenueEstimate: number;
  pendingFeedbackCount: number;
  pendingEnquiriesCount: number;
  fleetCount: number;
}
