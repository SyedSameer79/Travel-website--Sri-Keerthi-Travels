-- ========================================================
-- SRI KEERTHI TOURS & TRAVELS — SEED VEHICLES DATA
-- ========================================================

INSERT INTO public.vehicles (
    id, name, type, seating, luggage, ac, price_per_km, price_per_day, rating, is_available, description, features, terms, images
) VALUES 
(
    '11111111-1111-1111-1111-111111110001',
    'Maruti Suzuki Dzire',
    'sedan',
    4,
    2,
    true,
    13.00,
    2800.00,
    4.9,
    true,
    'Comfortable, air-conditioned compact sedan ideal for Tirumala darshan, local temple visits, and airport pickups.',
    '["AC with Climate Control", "Comfortable Fabric Seats", "Bluetooth Audio & USB Charging", "Ample Boot Space for 2 Large Bags", "Professional Uniformed Driver", "Toll & Fastag Enabled"]'::jsonb,
    '["Driver allowance ₹300/day extra for outstation", "Minimum 250 km/day for outstation bookings", "Tolls & parking paid by customer at actuals", "Night driving charge applies after 10:00 PM"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80']
),
(
    '11111111-1111-1111-1111-111111110003',
    'Maruti Suzuki Ertiga',
    'suv',
    6,
    3,
    true,
    17.00,
    3800.00,
    4.9,
    true,
    'Popular 7-seater MUV offering flexibility, great mileage, and plush seating for medium-sized families traveling across Andhra and Tamil Nadu.',
    '["6+1 Seating Layout", "Dual Air Conditioning (Front & Rear)", "Foldable 3rd Row for Extra Luggage", "Smooth Suspension", "GPS Vehicle Tracking", "Experienced Temple Route Driver"]'::jsonb,
    '["Minimum 300 km/day for outstation trips", "Driver food/stay bata ₹400/day", "State border permits paid by customer where applicable"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80']
),
(
    '11111111-1111-1111-1111-111111110004',
    'Toyota Innova (Classic 7+1)',
    'innova',
    7,
    4,
    true,
    19.00,
    4400.00,
    4.9,
    true,
    'The king of highway reliability. Proven comfort and safety for family pilgrimages, Kanipakam, Srikalahasti, and outstation holiday tours.',
    '["7+1 Captain / Bench Seating", "Roof-mounted AC vents for all rows", "Generous Luggage Capacity", "Heavy Duty Suspension", "24/7 Roadside Assistance Coverage", "Seasoned Ghat Road Certified Chauffeur"]'::jsonb,
    '["Minimum 300 km/day for outstation trips", "Driver bata ₹400/day", "Tolls & parking extra at actuals"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80']
),
(
    '11111111-1111-1111-1111-111111110005',
    'Toyota Innova Crysta (Luxury Executive)',
    'crysta',
    7,
    5,
    true,
    22.00,
    5200.00,
    5.0,
    true,
    'Premium flagship MPV featuring plush leather captain chairs, ambient lighting, unmatched silent cabin, and ultimate ride comfort.',
    '["Plush Leather Captain Recliner Seats", "Automatic Multi-zone AC", "Whisper Quiet Cabin", "Individual Mobile Fast Charging Ports", "Top-tier Safety with 7 Airbags & ABS", "VIP Chauffeur in Professional Uniform"]'::jsonb,
    '["Minimum 300 km/day for outstation trips", "Driver bata ₹500/day", "Interstate permits & parking paid at actuals"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80']
),
(
    '11111111-1111-1111-1111-111111110006',
    'Toyota Fortuner 4x4 Luxury',
    'premium',
    7,
    4,
    true,
    32.00,
    8500.00,
    5.0,
    true,
    'Commanding presence, VIP styling, high ground clearance, and ultra-luxurious travel for VIP delegates, weddings, and premium temple visits.',
    '["VIP Leather Interiors", "High-Stance 4x4 Drive", "JBL Premium Sound System", "Rear AC Control & Sunshades", "Chilled Glove Box", "Executive VIP Protocol Chauffeur"]'::jsonb,
    '["Minimum 250 km/day billing", "Driver allowance ₹600/day", "Deposit required for premium multi-day hire"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80']
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    type = EXCLUDED.type,
    seating = EXCLUDED.seating,
    luggage = EXCLUDED.luggage,
    ac = EXCLUDED.ac,
    price_per_km = EXCLUDED.price_per_km,
    price_per_day = EXCLUDED.price_per_day,
    rating = EXCLUDED.rating,
    is_available = EXCLUDED.is_available,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    terms = EXCLUDED.terms,
    images = EXCLUDED.images,
    updated_at = NOW();
