-- ========================================================
-- SRI KEERTHI TOURS & TRAVELS — SUPABASE SCHEMA & RLS
-- Location: Tirupati, Andhra Pradesh, India
-- ========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
-- 1. BUSINESS SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.business_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name TEXT NOT NULL DEFAULT 'Sri Keerthi Tours & Travels',
    tagline TEXT NOT NULL DEFAULT 'Your Trusted Travel Partner in Tirupati',
    primary_phone TEXT NOT NULL DEFAULT '9398610066',
    secondary_phone TEXT NOT NULL DEFAULT '9573058438',
    whatsapp_number TEXT NOT NULL DEFAULT '9398610066',
    email TEXT NOT NULL DEFAULT 'contact@srikeerthitravels.com',
    contact_person TEXT NOT NULL DEFAULT 'Somu',
    office_address TEXT NOT NULL DEFAULT 'D.No. 19-3-13/A, Near RTC Bus Stand, Tirupati, Andhra Pradesh 517501, India',
    working_hours TEXT NOT NULL DEFAULT '24 Hours / 7 Days a Week',
    instagram_url TEXT DEFAULT 'https://instagram.com/srikeerthitravels',
    upi_id TEXT NOT NULL DEFAULT '9398610066@ybl',
    bank_name TEXT NOT NULL DEFAULT 'State Bank of India',
    account_name TEXT NOT NULL DEFAULT 'Sri Keerthi Tours and Travels',
    account_number TEXT NOT NULL DEFAULT '39820194812',
    ifsc_code TEXT NOT NULL DEFAULT 'SBIN0000922',
    bank_branch TEXT NOT NULL DEFAULT 'Tirupati Main Branch',
    payment_instructions TEXT NOT NULL DEFAULT 'Please complete the transfer or UPI payment and upload the screenshot/receipt with your Booking Reference.',
    feedback_url TEXT NOT NULL DEFAULT 'https://srikeerthitravels.com/feedback',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default row if empty
INSERT INTO public.business_settings (id)
SELECT '00000000-0000-0000-0000-000000000001'::uuid
WHERE NOT EXISTS (SELECT 1 FROM public.business_settings);


-- 2. USER ROLES TABLE
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('admin', 'customer')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, role)
);


-- 3. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT,
    email TEXT NOT NULL,
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- Helper Function: Check Admin (Security Definer avoids recursive RLS)
CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    IF user_id IS NULL THEN
        RETURN FALSE;
    END IF;
    RETURN EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_roles.user_id = is_admin.user_id AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 4. VEHICLES TABLE
CREATE TABLE IF NOT EXISTS public.vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('sedan', 'suv', 'innova', 'crysta', 'premium')),
    seating INTEGER NOT NULL,
    luggage INTEGER NOT NULL,
    ac BOOLEAN NOT NULL DEFAULT true,
    price_per_km NUMERIC NOT NULL,
    price_per_day NUMERIC NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 4.9,
    is_available BOOLEAN DEFAULT true,
    description TEXT NOT NULL,
    features JSONB DEFAULT '[]'::jsonb,
    terms JSONB DEFAULT '[]'::jsonb,
    images TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4b. VEHICLE IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.vehicle_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES public.vehicles(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT false,
    caption TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 5. TEMPO TRAVELLERS TABLE
CREATE TABLE IF NOT EXISTS public.tempo_travellers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    seating INTEGER NOT NULL CHECK (seating IN (12, 17, 20, 26)),
    ac BOOLEAN NOT NULL DEFAULT true,
    luggage INTEGER NOT NULL,
    driver_included BOOLEAN NOT NULL DEFAULT true,
    price_per_day NUMERIC NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 4.9,
    is_available BOOLEAN DEFAULT true,
    description TEXT NOT NULL,
    features JSONB DEFAULT '[]'::jsonb,
    terms JSONB DEFAULT '[]'::jsonb,
    images TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5b. TEMPO IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.tempo_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tempo_id UUID NOT NULL REFERENCES public.tempo_travellers(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT false,
    caption TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 6. TOUR PACKAGES TABLE
CREATE TABLE IF NOT EXISTS public.tour_packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    cover_image TEXT NOT NULL,
    gallery TEXT[] DEFAULT ARRAY[]::TEXT[],
    duration TEXT NOT NULL, -- e.g. "3 Days / 2 Nights"
    starting_price NUMERIC NOT NULL,
    destinations TEXT[] DEFAULT ARRAY[]::TEXT[],
    rating NUMERIC(3, 2) DEFAULT 4.9,
    inclusions TEXT[] DEFAULT ARRAY[]::TEXT[],
    exclusions TEXT[] DEFAULT ARRAY[]::TEXT[],
    available_dates JSONB DEFAULT '[]'::jsonb,
    itinerary JSONB DEFAULT '[]'::jsonb,
    travel_details TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6b. TOUR ITINERARIES TABLE
CREATE TABLE IF NOT EXISTS public.tour_itineraries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID NOT NULL REFERENCES public.tour_packages(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    meals TEXT,
    activities TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6c. TOUR PACKAGE DATES TABLE
CREATE TABLE IF NOT EXISTS public.tour_package_dates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tour_id UUID NOT NULL REFERENCES public.tour_packages(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    available_seats INTEGER DEFAULT 20,
    price_override NUMERIC,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 7. BOOKING SEQUENCE FOR SAFE UNIQUE REFERENCE GENERATION
CREATE SEQUENCE IF NOT EXISTS booking_ref_seq START 1001;

CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.reference_code IS NULL OR NEW.reference_code = '' THEN
        NEW.reference_code := 'SKT-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(NEXTVAL('booking_ref_seq')::TEXT, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- 8. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_code TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    service_type TEXT NOT NULL CHECK (service_type IN ('car_rental', 'tempo_traveller', 'tour_package')),
    item_id UUID,
    item_title TEXT NOT NULL,
    pickup_location TEXT NOT NULL,
    destination TEXT NOT NULL,
    pickup_date DATE NOT NULL,
    pickup_time TIME NOT NULL,
    return_date DATE NOT NULL,
    return_time TIME NOT NULL,
    passenger_count INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_address TEXT,
    special_requests TEXT,
    estimated_amount NUMERIC NOT NULL,
    payment_method TEXT NOT NULL CHECK (payment_method IN ('pay_at_office', 'bank_transfer', 'upi_payment', 'pay_to_driver')),
    payment_status TEXT NOT NULL DEFAULT 'pending_offline_payment' 
        CHECK (payment_status IN ('pending_offline_payment', 'receipt_submitted', 'verified', 'pay_at_office', 'pay_to_driver')),
    booking_status TEXT NOT NULL DEFAULT 'pending' 
        CHECK (booking_status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger for booking reference
DROP TRIGGER IF EXISTS trg_booking_reference ON public.bookings;
CREATE TRIGGER trg_booking_reference
BEFORE INSERT ON public.bookings
FOR EACH ROW EXECUTE FUNCTION generate_booking_reference();


-- 8b. BOOKING TRAVELLERS TABLE
CREATE TABLE IF NOT EXISTS public.booking_travellers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    age INTEGER,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other')),
    id_proof_type TEXT,
    id_proof_number TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 9. PAYMENT RECEIPTS TABLE
CREATE TABLE IF NOT EXISTS public.payment_receipts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    storage_path TEXT NOT NULL,
    uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 10. FEEDBACK TABLE
CREATE TABLE IF NOT EXISTS public.feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    booking_reference TEXT,
    service_type TEXT NOT NULL,
    overall_rating INTEGER NOT NULL CHECK (overall_rating BETWEEN 1 AND 5),
    driver_rating INTEGER CHECK (driver_rating BETWEEN 1 AND 5),
    vehicle_rating INTEGER CHECK (vehicle_rating BETWEEN 1 AND 5),
    service_rating INTEGER CHECK (service_rating BETWEEN 1 AND 5),
    comments TEXT NOT NULL,
    would_recommend BOOLEAN NOT NULL DEFAULT true,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 11. CONTACT ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.contact_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'resolved')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================

ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicle_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tempo_travellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tempo_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_package_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_travellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

-- 1. Business Settings Policies
CREATE POLICY "Public read business settings" ON public.business_settings
    FOR SELECT USING (true);

CREATE POLICY "Admin update business settings" ON public.business_settings
    FOR UPDATE USING (public.is_admin(auth.uid()));

-- 2. User Roles Policies
CREATE POLICY "Users read own role" ON public.user_roles
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Admin full manage roles" ON public.user_roles
    FOR ALL USING (public.is_admin(auth.uid()));

-- 3. Profiles Policies
CREATE POLICY "Users read own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin(auth.uid()));

CREATE POLICY "Users insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- 4. Vehicles & Images Policies
CREATE POLICY "Public read vehicles" ON public.vehicles
    FOR SELECT USING (true);

CREATE POLICY "Admin manage vehicles" ON public.vehicles
    FOR ALL USING (public.is_admin(auth.uid()));

CREATE POLICY "Public read vehicle images" ON public.vehicle_images
    FOR SELECT USING (true);

CREATE POLICY "Admin manage vehicle images" ON public.vehicle_images
    FOR ALL USING (public.is_admin(auth.uid()));

-- 5. Tempo Travellers & Images Policies
CREATE POLICY "Public read tempo travellers" ON public.tempo_travellers
    FOR SELECT USING (true);

CREATE POLICY "Admin manage tempo travellers" ON public.tempo_travellers
    FOR ALL USING (public.is_admin(auth.uid()));

CREATE POLICY "Public read tempo images" ON public.tempo_images
    FOR SELECT USING (true);

CREATE POLICY "Admin manage tempo images" ON public.tempo_images
    FOR ALL USING (public.is_admin(auth.uid()));

-- 6. Tour Packages & Child Policies
CREATE POLICY "Public read tour packages" ON public.tour_packages
    FOR SELECT USING (is_active = true OR public.is_admin(auth.uid()));

CREATE POLICY "Admin manage tour packages" ON public.tour_packages
    FOR ALL USING (public.is_admin(auth.uid()));

CREATE POLICY "Public read tour itineraries" ON public.tour_itineraries
    FOR SELECT USING (true);

CREATE POLICY "Admin manage tour itineraries" ON public.tour_itineraries
    FOR ALL USING (public.is_admin(auth.uid()));

CREATE POLICY "Public read tour package dates" ON public.tour_package_dates
    FOR SELECT USING (is_active = true OR public.is_admin(auth.uid()));

CREATE POLICY "Admin manage tour package dates" ON public.tour_package_dates
    FOR ALL USING (public.is_admin(auth.uid()));

-- 7. Bookings Policies
CREATE POLICY "Public create bookings" ON public.bookings
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users view own bookings" ON public.bookings
    FOR SELECT USING (
        (auth.uid() IS NOT NULL AND auth.uid() = user_id) OR
        public.is_admin(auth.uid())
    );

CREATE POLICY "Users cancel own pending booking" ON public.bookings
    FOR UPDATE USING (
        (auth.uid() IS NOT NULL AND auth.uid() = user_id AND booking_status = 'pending') OR
        public.is_admin(auth.uid())
    );

-- 7b. Booking Travellers Policies
CREATE POLICY "Public create booking travellers" ON public.booking_travellers
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users view own booking travellers" ON public.booking_travellers
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.bookings
            WHERE bookings.id = booking_travellers.booking_id
            AND ((auth.uid() IS NOT NULL AND auth.uid() = bookings.user_id) OR public.is_admin(auth.uid()))
        )
    );

-- 8. Payment Receipts Policies (Strictly private)
CREATE POLICY "Users view own payment receipts" ON public.payment_receipts
    FOR SELECT USING (
        uploaded_by = auth.uid() OR public.is_admin(auth.uid())
    );

CREATE POLICY "Users insert payment receipts" ON public.payment_receipts
    FOR INSERT WITH CHECK (true);

-- 9. Feedback Policies
CREATE POLICY "Public view approved feedback" ON public.feedback
    FOR SELECT USING (status = 'approved' OR public.is_admin(auth.uid()));

CREATE POLICY "Public create feedback" ON public.feedback
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin manage feedback" ON public.feedback
    FOR ALL USING (public.is_admin(auth.uid()));

-- 10. Contact Enquiries Policies
CREATE POLICY "Public create contact enquiry" ON public.contact_enquiries
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin manage contact enquiries" ON public.contact_enquiries
    FOR ALL USING (public.is_admin(auth.uid()));


-- ========================================================
-- STORAGE BUCKETS & POLICIES SETUP
-- ========================================================

-- Insert storage buckets if storage extension is active
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('vehicle-images', 'vehicle-images', true),
    ('tempo-images', 'tempo-images', true),
    ('tour-images', 'tour-images', true),
    ('payment-receipts', 'payment-receipts', false)
ON CONFLICT (id) DO NOTHING;

-- Public read for marketing images
CREATE POLICY "Public read vehicle images storage"
ON storage.objects FOR SELECT
USING (bucket_id = 'vehicle-images');

CREATE POLICY "Public read tempo images storage"
ON storage.objects FOR SELECT
USING (bucket_id = 'tempo-images');

CREATE POLICY "Public read tour images storage"
ON storage.objects FOR SELECT
USING (bucket_id = 'tour-images');

-- Admin write for marketing images
CREATE POLICY "Admin write vehicle images storage"
ON storage.objects FOR ALL
USING (bucket_id = 'vehicle-images' AND public.is_admin(auth.uid()));

CREATE POLICY "Admin write tempo images storage"
ON storage.objects FOR ALL
USING (bucket_id = 'tempo-images' AND public.is_admin(auth.uid()));

CREATE POLICY "Admin write tour images storage"
ON storage.objects FOR ALL
USING (bucket_id = 'tour-images' AND public.is_admin(auth.uid()));

-- Private receipts storage policies: Customer uploads, admin reads/manages
CREATE POLICY "Customers upload payment receipts"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payment-receipts');

CREATE POLICY "Customers & Admin view payment receipts"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'payment-receipts' AND 
    (auth.uid() = owner OR public.is_admin(auth.uid()))
);
