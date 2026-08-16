-- ========================================================
-- SRI KEERTHI TOURS & TRAVELS — COMPLETE SEED DATA
-- Location: Tirupati, Andhra Pradesh, India
-- ========================================================

-- 1. BUSINESS SETTINGS
INSERT INTO public.business_settings (
    id,
    company_name,
    tagline,
    primary_phone,
    secondary_phone,
    whatsapp_number,
    email,
    contact_person,
    office_address,
    working_hours,
    instagram_url,
    upi_id,
    bank_name,
    account_name,
    account_number,
    ifsc_code,
    bank_branch,
    payment_instructions,
    feedback_url
) VALUES (
    '00000000-0000-0000-0000-000000000001',
    'Sri Keerthi Tours & Travels',
    'Your Trusted Travel Partner in Tirupati',
    '9398610066',
    '9573058438',
    '9398610066',
    'contact@srikeerthitravels.com',
    'Somu',
    'D.No. 19-3-13/A, Near RTC Bus Stand, Tirupati, Andhra Pradesh 517501, India',
    '24 Hours / 7 Days a Week',
    'https://instagram.com/srikeerthitravels',
    '9398610066@ybl',
    'State Bank of India',
    'Sri Keerthi Tours and Travels',
    '39820194812',
    'SBIN0000922',
    'Tirupati Main Branch',
    'Please complete the UPI or Net Banking transfer and upload the transaction screenshot or receipt here with your Booking Reference.',
    'https://srikeerthitravels.com/feedback'
) ON CONFLICT (id) DO UPDATE SET
    company_name = EXCLUDED.company_name,
    primary_phone = EXCLUDED.primary_phone,
    secondary_phone = EXCLUDED.secondary_phone,
    whatsapp_number = EXCLUDED.whatsapp_number,
    upi_id = EXCLUDED.upi_id,
    office_address = EXCLUDED.office_address;


-- 2. VEHICLES (CARS & SUVS)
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


-- 3. VEHICLE IMAGES
INSERT INTO public.vehicle_images (
    id, vehicle_id, image_url, is_primary, caption
) VALUES
(
    '11111111-1111-1111-1111-111111110011',
    '11111111-1111-1111-1111-111111110001',
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    true,
    'Maruti Suzuki Dzire AC Sedan'
),
(
    '11111111-1111-1111-1111-111111110013',
    '11111111-1111-1111-1111-111111110003',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    true,
    'Maruti Suzuki Ertiga 6+1 MUV'
),
(
    '11111111-1111-1111-1111-111111110014',
    '11111111-1111-1111-1111-111111110004',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    true,
    'Toyota Innova Classic 7+1'
),
(
    '11111111-1111-1111-1111-111111110015',
    '11111111-1111-1111-1111-111111110005',
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
    true,
    'Toyota Innova Crysta Luxury Captain Seats'
),
(
    '11111111-1111-1111-1111-111111110016',
    '11111111-1111-1111-1111-111111110006',
    'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80',
    true,
    'Toyota Fortuner 4x4 Luxury VIP'
)
ON CONFLICT (id) DO UPDATE SET
    image_url = EXCLUDED.image_url,
    caption = EXCLUDED.caption;


-- 4. TEMPO TRAVELLERS
INSERT INTO public.tempo_travellers (
    id, name, seating, ac, luggage, driver_included, price_per_day, rating, is_available, description, features, terms, images
) VALUES
(
    '22222222-2222-2222-2222-222222220001',
    '12-Seater Luxury Maharaja Tempo Traveller',
    12,
    true,
    8,
    true,
    6500.00,
    4.9,
    true,
    'Customized 1x1 Maharaja pushback recliner seats, personal reading lights, LED TV, and powerful AC. The most popular choice for family darshan trips.',
    '["1x1 Luxury Maharaja Reclining Seats", "High-Roof AC Cabin with Mood Lighting", "Android LED Smart TV & Music System", "Individual Mobile Charging Ports", "Dedicated Rear Luggage Boot", "Experienced Hill Driver Included"]'::jsonb,
    '["Minimum 300 km/day for outstation", "Driver bata ₹500/day", "Tolls, state permits & parking at actuals", "AC is not operated when engine is switched off or on steep stationary hill halts"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80']
),
(
    '22222222-2222-2222-2222-222222220002',
    '17-Seater Deluxe Pushback Tempo Traveller',
    17,
    true,
    10,
    true,
    7800.00,
    4.9,
    true,
    'Spacious 2x1 pushback layout accommodating up to 17 passengers in total comfort. Ideal for extended family pilgrimages across South India.',
    '["2x1 Pushback Ergonomic Seats", "Powerful Dual AC Compressors", "High Quality Audio System with Mic for Guides", "Top Carrier with Waterproof Tarpaulin", "Curtains on all Panoramic Windows", "Certified Commercial Chauffeur Included"]'::jsonb,
    '["Minimum 300 km/day outstation billing", "Driver bata ₹550/day", "All tolls, parking and interstate entry taxes to be borne by renter"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80']
),
(
    '22222222-2222-2222-2222-222222220003',
    '20-Seater Executive Force Tempo Traveller',
    20,
    true,
    12,
    true,
    9000.00,
    4.8,
    true,
    'Heavy-duty Force Motors 20-seater with air suspension and large aisle space for large pilgrim groups, wedding guests, and corporate outings.',
    '["2x2 Comfortable High-Back Seats", "Central Air Conditioning with Individual Vents", "Digital Stereo & PA System", "Deep Tinted Heat-Resistant Windows", "Generous Boot & Roof Storage", "Uniformed Driver & Cleaner Included"]'::jsonb,
    '["Minimum 350 km/day for outstation", "Driver allowance ₹600/day", "Parking, toll taxes & border permits extra at actuals"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80']
),
(
    '22222222-2222-2222-2222-222222220004',
    '26-Seater Force Urbania / Cruiser Super-Deluxe',
    26,
    true,
    16,
    true,
    11500.00,
    5.0,
    true,
    'The pinnacle of group luxury travel. Ultra-modern aesthetic, monocoque body, European ride quality, individual AC nozzles, and massive luggage capacity.',
    '["Force Urbania / Super-Deluxe 26-Seater", "Monocoque Chassis for Smooth Limousine-like Ride", "Individual Reading Lights & USB Type-C Fast Chargers", "Individual AC Louvers at every seat", "Large Rear Storage & Underfloor Trunks", "Trained Interstate Tour Chauffeur Included"]'::jsonb,
    '["Minimum 350 km/day outstation billing", "Driver bata ₹700/day", "Entry taxes, parking fees, and toll plazas as per actual receipts"]'::jsonb,
    ARRAY['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80']
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    seating = EXCLUDED.seating,
    ac = EXCLUDED.ac,
    luggage = EXCLUDED.luggage,
    driver_included = EXCLUDED.driver_included,
    price_per_day = EXCLUDED.price_per_day,
    rating = EXCLUDED.rating,
    is_available = EXCLUDED.is_available,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    terms = EXCLUDED.terms,
    images = EXCLUDED.images,
    updated_at = NOW();


-- 5. TEMPO IMAGES
INSERT INTO public.tempo_images (
    id, tempo_id, image_url, is_primary, caption
) VALUES
(
    '22222222-2222-2222-2222-222222220011',
    '22222222-2222-2222-2222-222222220001',
    'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    true,
    '12-Seater Luxury Maharaja Tempo Exterior & Interior'
),
(
    '22222222-2222-2222-2222-222222220012',
    '22222222-2222-2222-2222-222222220002',
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    true,
    '17-Seater Deluxe Pushback Tempo'
),
(
    '22222222-2222-2222-2222-222222220013',
    '22222222-2222-2222-2222-222222220003',
    'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    true,
    '20-Seater Force Tempo Traveller'
),
(
    '22222222-2222-2222-2222-222222220014',
    '22222222-2222-2222-2222-222222220004',
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    true,
    '26-Seater Force Urbania Super Deluxe'
)
ON CONFLICT (id) DO UPDATE SET
    image_url = EXCLUDED.image_url,
    caption = EXCLUDED.caption;


-- 6. TOUR PACKAGES
INSERT INTO public.tour_packages (
    id, title, slug, cover_image, gallery, duration, starting_price, destinations, rating, inclusions, exclusions, itinerary, travel_details, is_active
) VALUES
(
    '33333333-3333-3333-3333-333333330001',
    'Tirupati & Tirumala Balaji Special Darshan Tour',
    'tirupati-tirumala-balaji-darshan',
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    '1 Day / Local',
    2499.00,
    ARRAY['Tirumala Venkateswara Temple', 'Padmavathi Ammavari Temple (Tiruchanur)', 'Kapila Theertham', 'Sri Govindaraja Swamy Temple', 'ISKCON Tirupati'],
    4.95,
    ARRAY['Sanitized AC Cab with Driver for 12 Hours', 'Pickup & Drop from Tirupati Hotel/Station', 'Driver Allowance & Fuel Included', 'Tirumala Ghat Road Tolls Included', 'Darshan Timing Guidance by Local Driver'],
    ARRAY['Temple Darshan Tickets / Seva Passes', 'Food & Refreshments', 'Personal Pujas & Tonsuring charges', 'Camera Fees & Temple Parking where applicable'],
    '[
        {"day_number": 1, "title": "Sacred Darshan & Local Temples Circuit", "description": "Early morning pickup from your Tirupati hotel or railway station. Drive up the scenic Seshachalam hills to Tirumala for Lord Venkateswara Balaji Darshan. Post darshan, visit Akasha Ganga, Papavinasam, and Srivari Padalu. Descend to Tirupati in the afternoon and visit Sri Padmavathi Ammavari Temple in Tiruchanur, ancient Kapila Theertham waterfalls, and Govindaraja Swamy temple before evening drop.", "meals": "Guide assistance for pure veg dining"}
    ]'::jsonb,
    'Pick-up available from any hotel, residence, Tirupati Railway Station, or Tirupati Airport. Traditional dress code strictly enforced at Tirumala (Dhoti/Kurta for Men, Saree/Chudidar with Dupatta for Women).',
    true
),
(
    '33333333-3333-3333-3333-333333330002',
    'Tirupati, Kanipakam & Srikalahasti Same-Day Darshan',
    'tirupati-kanipakam-srikalahasti-darshan',
    'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    '1 Day / Tri-Temple',
    3800.00,
    ARRAY['Kanipakam Varasiddhi Vinayaka Temple', 'Srikalahasti Rahu-Ketu Kshetram', 'Tiruchanur Padmavathi Temple'],
    4.92,
    ARRAY['Private AC Sedan or MUV with Chauffeur', 'Driver bata, fuel, parking & toll charges', 'Pickup and return drop at Tirupati location'],
    ARRAY['Special puja tickets at Srikalahasti (Rahu Ketu puja)', 'Food and personal offerings'],
    '[
        {"day_number": 1, "title": "Complete Tri-Temple Auspicious Darshan Circuit", "description": "Morning 6:00 AM pickup. Drive to Kanipakam for Lord Vinayaka blessings. Proceed to Srikalahasteeswara Temple for Rahu Ketu Sarpa Dosha Nivarana puja and Shiva darshan. Conclude with Goddess Padmavathi darshan at Tiruchanur with return drop by 8:00 PM.", "meals": "None"}
    ]'::jsonb,
    'Fast-track tri-temple circuit connecting the three most powerful pilgrimage centers in the Chittoor/Tirupati district.',
    true
),
(
    '33333333-3333-3333-3333-333333330003',
    'Sacred Tri-Temple Pilgrimage (Srikalahasti, Kanipakam & Golden Temple Vellore)',
    'srikalahasti-kanipakam-golden-temple',
    'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
    ],
    '2 Days / 1 Night',
    6999.00,
    ARRAY['Srikalahasti Rahu-Ketu Kshetram', 'Kanipakam Varasiddhi Vinayaka Temple', 'Sripuram Golden Temple (Vellore)', 'Arunachaleswarar Temple (Tiruvannamalai)'],
    4.9,
    ARRAY['Dedicated AC Vehicle (Dzire / Innova / Tempo as selected)', 'Experienced Route Driver & Toll Taxes', 'Interstate Permit for Tamil Nadu', 'Bottled Mineral Water on Board'],
    ARRAY['Hotel accommodation (can be added on request)', 'Rahu Ketu puja tickets at Srikalahasti', 'Meals & personal expenses'],
    '[
        {"day_number": 1, "title": "Srikalahasti Rahu Ketu Nivarana & Kanipakam Ganesha", "description": "Depart Tirupati at 6:30 AM towards Srikalahasteeswara Temple (Vayu Lingam) for powerful Rahu Ketu Sarpa Dosha Puja. Proceed to Kanipakam to seek blessings at the self-manifesting water idol of Lord Varasiddhi Vinayaka. Overnight stay in Chittoor/Vellore.", "meals": "Complimentary drinking water"},
        {"day_number": 2, "title": "Sripuram Golden Temple Vellore & Optional Tiruvannamalai", "description": "Morning darshan at the breathtaking 1,500 kg Gold-covered Sripuram Mahalakshmi Temple. Post lunch, continue to the spiritual cosmic vortex of Arunachaleswarar Shiva temple in Tiruvannamalai before returning to Tirupati by late evening.", "meals": "None"}
    ]'::jsonb,
    'Ideal weekend spiritual getaway from Tirupati. Rahu Ketu puja tokens can be purchased directly at Srikalahasti temple counter.',
    true
),
(
    '33333333-3333-3333-3333-333333330004',
    'Tirupati to Chennai & Mahabalipuram Coastal Heritage Tour',
    'tirupati-chennai-heritage-package',
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80'
    ],
    '2 Days / 1 Night',
    7499.00,
    ARRAY['Chennai Kapaleeshwarar Temple', 'Marina Beach & Santhome Cathedral', 'Mahabalipuram UNESCO Shore Temple', 'Pancha Rathas', 'Kanchipuram Silk Temples'],
    4.88,
    ARRAY['Private AC Cab with Highway Driver', 'Interstate Tamil Nadu border permits', 'Toll charges, parking & driver night bata'],
    ARRAY['Hotel stay in Chennai/Mahabalipuram', 'Monument entry tickets', 'Meals & personal purchases'],
    '[
        {"day_number": 1, "title": "Tirupati to Kanchipuram & Mahabalipuram", "description": "Morning drive to Kanchipuram silk weavers and Kamakshi Amman temple. Proceed along the scenic coastal East Coast Road to Mahabalipuram to explore the 7th-century UNESCO rock-cut monoliths and sunset Shore Temple.", "meals": "None"},
        {"day_number": 2, "title": "Chennai City Landmarks & Return", "description": "Visit Chennai Kapaleeshwarar temple in Mylapore, Santhome Basilica, and scenic Marina Beach promenade before returning to Tirupati by late evening.", "meals": "None"}
    ]'::jsonb,
    'Combines temple darshan with coastal sightseeing and world-famous UNESCO heritage marvels.',
    true
),
(
    '33333333-3333-3333-3333-333333330005',
    'South India Heritage & Grand Temple Circuit',
    'south-india-heritage-temples',
    'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80'
    ],
    '4 Days / 3 Nights',
    15999.00,
    ARRAY['Kanchipuram Silk & Temples', 'Mahabalipuram UNESCO Shore Temples', 'Pondicherry French Quarter & Promenade Beach', 'Chidambaram Nataraja Temple', 'Tanjore Brihadeeswarar Temple'],
    4.88,
    ARRAY['Private AC Cab / Tempo for entire 4-Day circuit', 'Chauffeur bata, tolls, interstate border permits, parking', '24/7 Helpline assistance throughout journey'],
    ARRAY['Hotel room charges', 'Monument entrance tickets & camera fees', 'Meals, food & beverage'],
    '[
        {"day_number": 1, "title": "Tirupati to Kanchipuram & Mahabalipuram", "description": "Depart Tirupati to Kanchipuram. Visit Ekambareswarar, Kamakshi Amman temple, and authentic Kanchi silk weaver centers. Drive along scenic ECR to Mahabalipuram for UNESCO Shore Temple sunset. Night stay in Mahabalipuram/Pondicherry.", "meals": "None"},
        {"day_number": 2, "title": "Pondicherry French Colony & Auroville", "description": "Explore the vibrant White Town, Promenade Beach, Sri Aurobindo Ashram, and Matrimandir in Auroville. Enjoy French-Tamil culinary blends. Night in Pondicherry.", "meals": "None"},
        {"day_number": 3, "title": "Pondicherry to Chidambaram & Thanjavur", "description": "Drive south to Chidambaram to witness the cosmic Akasha Lingam Nataraja temple. Reach Thanjavur and marvel at the 1,000-year-old architectural marvel Brihadeeswarar Big Temple. Night in Thanjavur.", "meals": "None"},
        {"day_number": 4, "title": "Trichy Rockfort & Return to Tirupati", "description": "Morning visit to Sri Ranganathaswamy Temple in Srirangam (world largest functioning Hindu temple complex). Scenic return drive to Tirupati with drop at your destination by 10:00 PM.", "meals": "None"}
    ]'::jsonb,
    'A masterfully crafted cultural and architectural voyage across Tamil Nadu UNESCO heritage marvels originating from Tirupati.',
    true
),
(
    '33333333-3333-3333-3333-333333330006',
    'Kerala Enchanting Backwaters & Misty Munnar Holiday',
    'kerala-munnar-alleppey-backwaters',
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80'
    ],
    '5 Days / 4 Nights',
    21999.00,
    ARRAY['Cochin Fort & Marine Drive', 'Munnar Tea Gardens & Mattupetty Dam', 'Thekkady Periyar Wildlife Sanctuary', 'Alleppey Traditional Houseboat Cruise'],
    4.96,
    ARRAY['All transfers and sightseeing by private dedicated vehicle', 'Experienced interstate highway chauffeur', 'All Kerala state entry taxes, tolls, parking and driver bata'],
    ARRAY['Hotel / Houseboat reservations', 'Safari boat tickets at Thekkady', 'Spice garden entry & Kathakali show tickets', 'Meals'],
    '[
        {"day_number": 1, "title": "Pickup & Scenic Drive to Munnar Tea Country", "description": "Arrive in Cochin or start journey from Tirupati/Bangalore. Ascend through mist-clad Western Ghats with stops at Cheeyappara and Valara waterfalls. Check in at Munnar resort.", "meals": "None"},
        {"day_number": 2, "title": "Munnar Tea Estates & Echo Point Sightseeing", "description": "Visit Eravikulam National Park (home to Nilgiri Tahr), Tata Tea Museum, Mattupetty Dam, Echo Point, and Kundala Lake. Relax with authentic Ayurvedic herbal massage.", "meals": "None"},
        {"day_number": 3, "title": "Munnar to Thekkady Spice Plantations", "description": "Drive through cardamom hills to Thekkady. Enjoy boat safari on Periyar Lake to spot wild elephants, and attend evening Kalaripayattu martial arts show.", "meals": "None"},
        {"day_number": 4, "title": "Thekkady to Alleppey Houseboat / Backwaters", "description": "Board luxury Kerala Houseboat or cruise Shikara boat through tranquil palm-fringed canals, lush paddy fields, and lagoons of Vembanad Lake.", "meals": "Traditional Kerala Lunch on houseboat (if booked)"},
        {"day_number": 5, "title": "Cochin City Tour & Departure", "description": "Visit Chinese Fishing Nets at Fort Kochi, Mattancherry Dutch Palace, Jewish Synagogue, and Marine Drive before return drop.", "meals": "None"}
    ]'::jsonb,
    'Customizable holiday with choice of Sedans, Crysta, or Luxury 12/17-seater Tempo Travellers for groups.',
    true
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    slug = EXCLUDED.slug,
    cover_image = EXCLUDED.cover_image,
    gallery = EXCLUDED.gallery,
    duration = EXCLUDED.duration,
    starting_price = EXCLUDED.starting_price,
    destinations = EXCLUDED.destinations,
    rating = EXCLUDED.rating,
    inclusions = EXCLUDED.inclusions,
    exclusions = EXCLUDED.exclusions,
    itinerary = EXCLUDED.itinerary,
    travel_details = EXCLUDED.travel_details,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();


-- 7. TOUR ITINERARIES TABLE (RELATIONAL ROWS)
INSERT INTO public.tour_itineraries (
    id, tour_id, day_number, title, description, meals, activities
) VALUES
(
    '33333333-3333-3333-3333-333333330101',
    '33333333-3333-3333-3333-333333330001',
    1,
    'Sacred Darshan & Local Temples Circuit',
    'Early morning pickup from your Tirupati hotel or railway station. Drive up the scenic Seshachalam hills to Tirumala for Lord Venkateswara Balaji Darshan. Post darshan, visit Akasha Ganga, Papavinasam, and Srivari Padalu. Descend to Tirupati in the afternoon and visit Sri Padmavathi Ammavari Temple in Tiruchanur, ancient Kapila Theertham waterfalls, and Govindaraja Swamy temple before evening drop.',
    'Guide assistance for pure veg dining',
    ARRAY['Tirumala Ghat Drive', 'Balaji Darshan', 'Papavinasam Visit', 'Tiruchanur Darshan']
),
(
    '33333333-3333-3333-3333-333333330102',
    '33333333-3333-3333-3333-333333330002',
    1,
    'Complete Tri-Temple Auspicious Darshan Circuit',
    'Morning 6:00 AM pickup. Drive to Kanipakam for Lord Vinayaka blessings. Proceed to Srikalahasteeswara Temple for Rahu Ketu Sarpa Dosha Nivarana puja and Shiva darshan. Conclude with Goddess Padmavathi darshan at Tiruchanur with return drop by 8:00 PM.',
    'None',
    ARRAY['Kanipakam Puja', 'Srikalahasti Rahu Ketu Pooja', 'Tiruchanur Ammavari Darshan']
),
(
    '33333333-3333-3333-3333-333333330103',
    '33333333-3333-3333-3333-333333330003',
    1,
    'Srikalahasti Rahu Ketu Nivarana & Kanipakam Ganesha',
    'Depart Tirupati at 6:30 AM towards Srikalahasteeswara Temple (Vayu Lingam) for powerful Rahu Ketu Sarpa Dosha Puja. Proceed to Kanipakam to seek blessings at the self-manifesting water idol of Lord Varasiddhi Vinayaka. Overnight stay in Chittoor/Vellore.',
    'Complimentary drinking water',
    ARRAY['Srikalahasti Darshan', 'Kanipakam Darshan', 'Drive to Vellore']
),
(
    '33333333-3333-3333-3333-333333330104',
    '33333333-3333-3333-3333-333333330003',
    2,
    'Sripuram Golden Temple Vellore & Tiruvannamalai',
    'Morning darshan at the breathtaking 1,500 kg Gold-covered Sripuram Mahalakshmi Temple. Post lunch, continue to the spiritual cosmic vortex of Arunachaleswarar Shiva temple in Tiruvannamalai before returning to Tirupati by late evening.',
    'None',
    ARRAY['Sripuram Golden Temple Darshan', 'Tiruvannamalai Temple Visit', 'Return to Tirupati']
),
(
    '33333333-3333-3333-3333-333333330105',
    '33333333-3333-3333-3333-333333330004',
    1,
    'Tirupati to Kanchipuram & Mahabalipuram',
    'Morning drive to Kanchipuram silk weavers and Kamakshi Amman temple. Proceed along the scenic coastal East Coast Road to Mahabalipuram to explore the 7th-century UNESCO rock-cut monoliths and sunset Shore Temple.',
    'None',
    ARRAY['Kanchi Kamakshi Darshan', 'Silk Weaving Visit', 'Shore Temple Sunset']
),
(
    '33333333-3333-3333-3333-333333330106',
    '33333333-3333-3333-3333-333333330004',
    2,
    'Chennai City Landmarks & Return',
    'Visit Chennai Kapaleeshwarar temple in Mylapore, Santhome Basilica, and scenic Marina Beach promenade before returning to Tirupati by late evening.',
    'None',
    ARRAY['Kapaleeshwarar Temple', 'Santhome Basilica', 'Marina Beach', 'Return to Tirupati']
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    meals = EXCLUDED.meals,
    activities = EXCLUDED.activities;


-- 8. APPROVED SAMPLE CUSTOMER FEEDBACK
INSERT INTO public.feedback (
    id, customer_name, customer_phone, booking_reference, service_type, overall_rating, driver_rating, vehicle_rating, service_rating, comments, would_recommend, status
) VALUES
(
    '44444444-4444-4444-4444-444444440001',
    'Sample Customer 1 (Pilgrim Family)',
    '9845012345',
    'SKT-SAMPLE-101',
    'Innova Crysta — Tirumala & Kanipakam',
    5, 5, 5, 5,
    '[SAMPLE TESTIMONIAL] Excellent service and well-maintained Innova Crysta for our family darshan trip to Tirumala and Kanipakam. Punctual chauffeur and transparent offline billing.',
    true,
    'approved'
),
(
    '44444444-4444-4444-4444-444444440002',
    'Sample Customer 2 (Extended Family Group)',
    '9443298765',
    'SKT-SAMPLE-102',
    '17-Seater Tempo Traveller — Tri-Temple Circuit',
    5, 5, 5, 5,
    '[SAMPLE TESTIMONIAL] The 17-seater Tempo Traveller was very comfortable with powerful dual AC and reclining pushback seats. Smooth ghat road driving up to Tirumala.',
    true,
    'approved'
),
(
    '44444444-4444-4444-4444-444444440003',
    'Sample Customer 3 (Airport Pickup)',
    '9980145678',
    'SKT-SAMPLE-103',
    'Maruti Dzire — Airport Pickup & Local Temples',
    5, 5, 5, 5,
    '[SAMPLE TESTIMONIAL] Driver was waiting on time at Renigunta airport. Clean sedan and polite driver who guided us through local temple timings.',
    true,
    'approved'
),
(
    '44444444-4444-4444-4444-444444440004',
    'Sample Customer 4 (South India Pilgrimage)',
    '9811234567',
    'SKT-SAMPLE-104',
    '12-Seater Maharaja Tempo — Vellore & Kanchi',
    5, 5, 5, 5,
    '[SAMPLE TESTIMONIAL] Luxury Maharaja 1x1 seats made the multi-day temple tour effortless for our senior citizens. Prompt communication on WhatsApp.',
    true,
    'approved'
)
ON CONFLICT (id) DO UPDATE SET
    customer_name = EXCLUDED.customer_name,
    service_type = EXCLUDED.service_type,
    overall_rating = EXCLUDED.overall_rating,
    comments = EXCLUDED.comments,
    status = EXCLUDED.status;
