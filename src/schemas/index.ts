import { z } from 'zod';

// Indian 10-digit phone regex (allowing optional +91 or leading 0)
export const phoneRegex = /^(?:(?:\+|0{0,2})91(\s*[- ]\s*)?|[0]?)?[6789]\d{9}$/;

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit Indian mobile number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const bookingSchema = z.object({
  service_type: z.enum(['car_rental', 'tempo_traveller', 'tour_package']),
  item_id: z.string().optional().nullable(),
  item_title: z.string().min(2, 'Please select or specify a vehicle or tour package'),
  pickup_location: z.string().min(2, 'Pickup location is required (e.g. Tirupati Railway Station / Hotel)'),
  destination: z.string().min(2, 'Destination or itinerary is required (e.g. Tirumala / Kanipakam)'),
  pickup_date: z.string().min(1, 'Pickup date is required'),
  pickup_time: z.string().min(1, 'Pickup time is required'),
  return_date: z.string().min(1, 'Return date is required'),
  return_time: z.string().min(1, 'Return time is required'),
  passenger_count: z.coerce.number().min(1, 'At least 1 passenger is required').max(50, 'Max 50 passengers'),
  customer_name: z.string().min(2, 'Full name is required'),
  customer_phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number'),
  customer_email: z.string().email('Please enter a valid email address'),
  customer_address: z.string().optional().nullable(),
  special_requests: z.string().optional().nullable(),
  estimated_amount: z.coerce.number().min(1, 'Estimated amount is required'),
  payment_method: z.enum(['pay_at_office', 'bank_transfer', 'upi_payment', 'pay_to_driver']),
});

export const feedbackSchema = z.object({
  customer_name: z.string().min(2, 'Please enter your name'),
  customer_phone: z.string().optional().nullable(),
  booking_reference: z.string().optional().nullable(),
  service_type: z.string().min(2, 'Please specify the service (e.g. Innova Crysta, 17-Seater Tempo, Tirumala Tour)'),
  overall_rating: z.coerce.number().min(1, 'Please select an overall rating').max(5),
  driver_rating: z.coerce.number().min(1).max(5).optional().nullable(),
  vehicle_rating: z.coerce.number().min(1).max(5).optional().nullable(),
  service_rating: z.coerce.number().min(1).max(5).optional().nullable(),
  comments: z.string().min(10, 'Please provide detailed comments (at least 10 characters)'),
  would_recommend: z.boolean().default(true),
});

export const contactEnquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit mobile number'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const businessSettingsSchema = z.object({
  company_name: z.string().min(2, 'Company name is required'),
  tagline: z.string().min(2, 'Tagline is required'),
  primary_phone: z.string().min(10, 'Primary phone is required'),
  secondary_phone: z.string().min(10, 'Secondary phone is required'),
  whatsapp_number: z.string().min(10, 'WhatsApp number is required'),
  email: z.string().email('Valid email is required'),
  contact_person: z.string().min(2, 'Contact person name is required'),
  office_address: z.string().min(5, 'Office address is required'),
  working_hours: z.string().min(2, 'Working hours is required'),
  instagram_url: z.string().optional().nullable(),
  upi_id: z.string().min(3, 'UPI ID is required'),
  bank_name: z.string().min(2, 'Bank name is required'),
  account_name: z.string().min(2, 'Account name is required'),
  account_number: z.string().min(5, 'Account number is required'),
  ifsc_code: z.string().min(4, 'IFSC Code is required'),
  bank_branch: z.string().min(2, 'Branch name is required'),
  payment_instructions: z.string().min(5, 'Payment instructions are required'),
  feedback_url: z.string().url('Must be a valid URL'),
});

export const vehicleFormSchema = z.object({
  name: z.string().min(2, 'Vehicle name is required'),
  type: z.enum(['sedan', 'suv', 'innova', 'crysta', 'premium']),
  seating: z.coerce.number().min(1).max(10),
  luggage: z.coerce.number().min(0).max(10),
  ac: z.boolean().default(true),
  price_per_km: z.coerce.number().min(1, 'Price per km required'),
  price_per_day: z.coerce.number().min(100, 'Price per day required'),
  rating: z.coerce.number().min(1).max(5).default(4.9),
  is_available: z.boolean().default(true),
  description: z.string().min(10, 'Description required'),
  featuresText: z.string().min(2, 'Comma-separated features required'),
  termsText: z.string().min(2, 'Comma-separated terms required'),
  imagesText: z.string().min(5, 'Comma-separated image URLs required'),
});

export const tempoFormSchema = z.object({
  name: z.string().min(2, 'Tempo name is required'),
  seating: z.coerce.number().refine((val) => [12, 17, 20, 26].includes(val), {
    message: 'Seating capacity must be 12, 17, 20, or 26',
  }),
  ac: z.boolean().default(true),
  luggage: z.coerce.number().min(1).max(30),
  driver_included: z.boolean().default(true),
  price_per_day: z.coerce.number().min(500, 'Price per day required'),
  rating: z.coerce.number().min(1).max(5).default(4.9),
  is_available: z.boolean().default(true),
  description: z.string().min(10, 'Description required'),
  featuresText: z.string().min(2, 'Comma-separated features required'),
  termsText: z.string().min(2, 'Comma-separated terms required'),
  imagesText: z.string().min(5, 'Comma-separated image URLs required'),
});

export const tourFormSchema = z.object({
  title: z.string().min(3, 'Tour title is required'),
  slug: z.string().min(3, 'Slug is required'),
  duration: z.string().min(2, 'Duration is required (e.g. 3 Days / 2 Nights)'),
  starting_price: z.coerce.number().min(100, 'Starting price required'),
  cover_image: z.string().url('Cover image must be a valid URL'),
  galleryText: z.string().min(5, 'Comma-separated gallery image URLs required'),
  destinationsText: z.string().min(3, 'Comma-separated destinations required'),
  inclusionsText: z.string().min(3, 'Comma-separated inclusions required'),
  exclusionsText: z.string().min(3, 'Comma-separated exclusions required'),
  travel_details: z.string().min(10, 'Travel details required'),
  rating: z.coerce.number().min(1).max(5).default(4.9),
  is_active: z.boolean().default(true),
});
