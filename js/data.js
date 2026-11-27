/**
 * StayEase - Hotel Database & Catalog
 * A collection of luxury, boutique, and premium stays across global destinations.
 */

const HOTELS_DATA = [
  {
    id: "se-101",
    name: "The Luminary Palace & Spa",
    tagline: "Epitome of Parisian Haussmann elegance overlooking the Eiffel Tower.",
    city: "Paris",
    country: "France",
    address: "24 Avenue Montaigne, 75008 Paris, France",
    destinationKey: "paris",
    propertyType: "Boutique Hotel",
    starRating: 5,
    ratingScore: 9.8,
    ratingCategory: "Exceptional",
    reviewCount: 642,
    pricePerNight: 580,
    discountPercent: 10,
    featured: true,
    badges: ["Best Seller", "Free Cancellation"],
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free High-Speed WiFi",
      "Full-service Spa",
      "Fine Dining Restaurant",
      "Eiffel Tower View",
      "Indoor Heated Pool",
      "24/7 Concierge",
      "Airport Chauffeur",
      "Breakfast Included",
      "Fitness Center"
    ],
    description: "Nestled in the prestigious 8th arrondissement of Paris, The Luminary Palace & Spa marries classical 19th-century French architecture with state-of-the-art contemporary luxury. Featuring award-winning dining curated by triple-Michelin-starred chefs, marble-clad wellness sanctuaries, and private balconies framing breathtaking Eiffel Tower vistas.",
    highlights: [
      "Private balconies with direct Eiffel Tower panorama",
      "Dior-partnered subterranean thermal spa",
      "Two Michelin-starred gourmet restaurant",
      "Private Mercedes-Maybach airport transfer service"
    ],
    categoryScores: {
      cleanliness: 9.9,
      comfort: 9.9,
      location: 9.9,
      service: 9.8,
      value: 9.4
    },
    rooms: [
      {
        id: "rm-101-a",
        name: "Deluxe Boulevard King",
        pricePerNight: 580,
        maxGuests: 2,
        bedType: "1 Plush King Bed",
        sizeSqFt: 480,
        view: "Montaigne Avenue View",
        perks: ["Free Breakfast Buffet", "Free Cancellation up to 48h", "Espresso Machine", "Marble Bath"],
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-101-b",
        name: "Prestige Eiffel Tower Suite",
        pricePerNight: 890,
        maxGuests: 3,
        bedType: "1 Grand King + 1 Rollaway",
        sizeSqFt: 780,
        view: "Direct Eiffel Tower Vista",
        perks: ["Private Balcony", "Champagne on Arrival", "Butler Service", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-101-c",
        name: "The Royal Penthouse Residence",
        pricePerNight: 1650,
        maxGuests: 4,
        bedType: "2 Master King Bedrooms",
        sizeSqFt: 1550,
        view: "360° Paris Panoramic",
        perks: ["Private Rooftop Terrace", "Personal Chef & Butler", "Limousine Transfers", "Daily Caviar Service"],
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Camille Laurent",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 10,
        date: "October 14, 2026",
        title: "The quintessential Parisian fairy tale stay!",
        comment: "Waking up to the sunrise hitting the Eiffel Tower from our private terrace was unforgettable. The staff anticipated every requirement before we even asked."
      },
      {
        id: "rev-2",
        author: "Julian Vance",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 9.6,
        date: "September 29, 2026",
        title: "Impeccable dining and spa sanctuary",
        comment: "The subterranean thermal baths are a dream after walking through Paris. Highly recommend dining at the hotel's garden terrace."
      }
    ]
  },
  {
    id: "se-102",
    name: "Amanpuri Azure Sanctuary & Villas",
    tagline: "Tropical paradise suspended between lush rainforest canopy and Indian Ocean azure.",
    city: "Bali",
    country: "Indonesia",
    address: "Uluwatu Clifftop Road 88, Bali 80361, Indonesia",
    destinationKey: "bali",
    propertyType: "Luxury Resort",
    starRating: 5,
    ratingScore: 9.9,
    ratingCategory: "Exceptional",
    reviewCount: 812,
    pricePerNight: 420,
    discountPercent: 15,
    featured: true,
    badges: ["Luxury Pick", "Oceanfront"],
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Private Clifftop Infinity Pool",
      "Ocean View",
      "Holistic Ayurvedic Spa",
      "Yoga Pavilions",
      "Free High-Speed WiFi",
      "Private Beach Access",
      "Sunset Cocktail Lounge",
      "Breakfast Included",
      "Airport Shuttle"
    ],
    description: "Perched majestically upon Uluwatu's dramatic ocean bluffs, Amanpuri Azure Sanctuary offers secluded private pool villas framed by tropical frangipani blossoms and panoramic sunsets. Indulge in tailored Balinese wellness rituals, open-air pavilion dining, and private beach coves.",
    highlights: [
      "Clifftop infinity pool extending 50m above the Indian Ocean",
      "Complimentary morning yoga and sound bowl sessions",
      "Private funicular railway down to a secluded white sand beach",
      "Zero-carbon sustainable architecture"
    ],
    categoryScores: {
      cleanliness: 9.9,
      comfort: 9.9,
      location: 10.0,
      service: 9.9,
      value: 9.6
    },
    rooms: [
      {
        id: "rm-102-a",
        name: "Clifftop Ocean Breeze Villa",
        pricePerNight: 420,
        maxGuests: 2,
        bedType: "1 Four-Poster King Bed",
        sizeSqFt: 850,
        view: "Unobstructed Ocean View",
        perks: ["Private Plunge Pool", "Outdoor Stone Bathtub", "Daily Afternoon Tea", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-102-b",
        name: "Two-Bedroom Royal Sanctuary",
        pricePerNight: 760,
        maxGuests: 5,
        bedType: "2 King Beds + 1 Daybed",
        sizeSqFt: 1600,
        view: "Panoramic Sunset Ocean View",
        perks: ["15m Private Infinity Pool", "Dedicated Butler", "Floating Breakfast Experience", "Free Spa Credit"],
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-3",
        author: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 10,
        date: "November 02, 2026",
        title: "Heaven on earth in Uluwatu",
        comment: "The cliff views are mesmerizing beyond words. Having breakfast served in our private pool while listening to the waves crash below is a memory of a lifetime."
      }
    ]
  },
  {
    id: "se-103",
    name: "The Gion Serenity Onsen & Ryokan",
    tagline: "Timeless Japanese tranquility, centuries-old gardens, and private thermal mineral baths.",
    city: "Kyoto",
    country: "Japan",
    address: "Higashiyama-ku, Minamimachi 302, Kyoto 605-0001, Japan",
    destinationKey: "kyoto",
    propertyType: "Boutique Hotel",
    starRating: 5,
    ratingScore: 9.7,
    ratingCategory: "Exceptional",
    reviewCount: 495,
    pricePerNight: 390,
    discountPercent: 0,
    featured: true,
    badges: ["Cultural Heritage", "Top Rated"],
    images: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Natural Mineral Hot Spring Onsen",
      "Zen Garden Courtyard",
      "Traditional Kaiseki Dining",
      "Free High-Speed WiFi",
      "Tea Ceremony Pavilion",
      "Yukata & Kimono Amenities",
      "Concierge Guided Walks",
      "Breakfast Included"
    ],
    description: "Located in Kyoto's historic geisha district, Gion Serenity brings ancient hospitality into refined modern harmony. Walk through scented hinoki cypress corridors to your suite with tatami mats, handmade cedar soaking tubs, and sliding shoji screens opening onto a tranquil koi pond.",
    highlights: [
      "Private outdoor onsen tub fed by natural volcanic hot springs",
      "Authentic multi-course Kaiseki dinner served in-suite",
      "Daily sunrise Zen meditation sessions led by local monks",
      "Walking distance to historic Yasaka Shrine and cherry blossom paths"
    ],
    categoryScores: {
      cleanliness: 10.0,
      comfort: 9.8,
      location: 9.9,
      service: 9.9,
      value: 9.3
    },
    rooms: [
      {
        id: "rm-103-a",
        name: "Hinoki Garden Suite",
        pricePerNight: 390,
        maxGuests: 2,
        bedType: "Traditional Futon or Western King",
        sizeSqFt: 520,
        view: "Zen Rock & Moss Garden",
        perks: ["Private Cypress Onsen", "Morning Matcha & Wagashi", "Kaiseki Breakfast", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-103-b",
        name: "The Imperial Tea Pavilion",
        pricePerNight: 680,
        maxGuests: 4,
        bedType: "2 Custom King Mattresses",
        sizeSqFt: 960,
        view: "Private Bamboo Grove Courtyard",
        perks: ["Private Open-Air Hot Spring", "Exclusive Tea Ceremony", "Evening 11-Course Kaiseki Feast", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-4",
        author: "Marcus Sterling",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 10,
        date: "October 18, 2026",
        title: "Pure peace in the heart of Gion",
        comment: "The cedar wood onsen under the starlit sky after a day of wandering Kyoto's temples is the most restorative experience I've had anywhere on earth."
      }
    ]
  },
  {
    id: "se-104",
    name: "Soneva Azure Atoll Overwater Resort",
    tagline: "Stilt villas floating over crystalline turquoise lagoons with retractable stargazing roofs.",
    city: "Maldives",
    country: "Maldives",
    address: "Baa Atoll Biosphere Reserve, Maldives",
    destinationKey: "maldives",
    propertyType: "Luxury Resort",
    starRating: 5,
    ratingScore: 9.9,
    ratingCategory: "Exceptional",
    reviewCount: 920,
    pricePerNight: 950,
    discountPercent: 12,
    featured: true,
    badges: ["Overwater Villa", "All-Inclusive"],
    images: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Direct Lagoon Ocean Access",
      "Private Water Slide into Ocean",
      "Retractable Stargazing Roof",
      "Overwater Net Hammocks",
      "PADI Diving & Marine Center",
      "Free High-Speed WiFi",
      "Private Seaplane Transfers",
      "Subaquatic Wine Cellar",
      "Breakfast Included"
    ],
    description: "Located within the UNESCO Biosphere Reserve of Baa Atoll, this eco-luxury icon redefines indulgence. Each villa is built over crystal lagoons with glass floor observation panels, private infinity plunge pools, and water slides descending straight into coral reef waters.",
    highlights: [
      "Master bedroom with retractable roof for midnight stargazing",
      "Resident marine biologist led manta ray and dolphin excursions",
      "Floating cinema under the stars",
      "Undersea dining and coral restoration nursery"
    ],
    categoryScores: {
      cleanliness: 9.9,
      comfort: 10.0,
      location: 10.0,
      service: 9.9,
      value: 9.5
    },
    rooms: [
      {
        id: "rm-104-a",
        name: "1-Bedroom Overwater Lagoon Villa",
        pricePerNight: 950,
        maxGuests: 2,
        bedType: "1 Master Canopy King Bed",
        sizeSqFt: 1100,
        view: "Unending Turquoise Lagoon",
        perks: ["Private Lagoon Slide", "Glass Bottom Flooring", "All-Inclusive Dining Option", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-104-b",
        name: "Ocean Reserve with Catamaran Nets",
        pricePerNight: 1550,
        maxGuests: 4,
        bedType: "2 Grand King Bedrooms",
        sizeSqFt: 2200,
        view: "Direct Coral Reef Lagoon",
        perks: ["Double-Deck Sundeck", "Private Chef Dinners", "Complimentary Seaplane Flights", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-5",
        author: "Sophia & Liam Davies",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 10,
        date: "November 10, 2026",
        title: "The greatest honeymoon destination on earth",
        comment: "Sliding from our bedroom into the turquoise ocean before breakfast was surreal. You haven't seen stars until you open the retractable roof at night."
      }
    ]
  },
  {
    id: "se-105",
    name: "The Chedi Alpine Chalet & Thermal Spa",
    tagline: "Swiss alpine grandeur featuring snow-capped peaks, stone fireplaces, and heated outdoor pools.",
    city: "Swiss Alps",
    country: "Switzerland",
    address: "Gotthardstrasse 4, 6490 Andermatt, Switzerland",
    destinationKey: "swiss alps",
    propertyType: "Alpine Villa",
    starRating: 5,
    ratingScore: 9.6,
    ratingCategory: "Exceptional",
    reviewCount: 388,
    pricePerNight: 620,
    discountPercent: 0,
    featured: true,
    badges: ["Ski-In/Ski-Out", "Winter Luxury"],
    images: [
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Ski-in / Ski-out Access",
      "Heated Alpine Infinity Pool",
      "Thermal Hydrotherapy Circuit",
      "Granite Open Fireplace",
      "Michelin Star Alpine Grill",
      "Free High-Speed WiFi",
      "Ski Valet & Boot Warmers",
      "Pet Friendly",
      "Breakfast Included"
    ],
    description: "Surrounded by majestic Swiss peaks, The Chedi blends Asian-inspired warmth with traditional timber chalet luxury. Sink into cashmere-lined loungers by granite fireplaces, swim in heated outdoor pools while snow drifts down, and ski straight to your room doorstep.",
    highlights: [
      "35m heated indoor pool with panoramic glass alpine views",
      "Ski butler service delivering warmed boots to the slopes",
      "Walk-in five-meter glass cheese humidor with curated wine pairings",
      "Private helipad for heli-skiing tours"
    ],
    categoryScores: {
      cleanliness: 9.9,
      comfort: 9.9,
      location: 9.8,
      service: 9.7,
      value: 9.2
    },
    rooms: [
      {
        id: "rm-105-a",
        name: "Deluxe Alpine Fireplace Suite",
        pricePerNight: 620,
        maxGuests: 2,
        bedType: "1 Handcrafted King Bed",
        sizeSqFt: 620,
        view: "Snowy Mountain Peaks",
        perks: ["Granite Fireplace", "Deep Granite Soaking Tub", "Complimentary Ski Passes", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-105-b",
        name: "The Matterhorn Chalet Loft",
        pricePerNight: 1100,
        maxGuests: 4,
        bedType: "2 King Beds + Living Lounge",
        sizeSqFt: 1300,
        view: "360° Alpine Range",
        perks: ["Private Finnish Sauna", "Private Chef Fondue Dinner", "Chauffeur Service", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-6",
        author: "Henrik Lindqvist",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 9.8,
        date: "October 05, 2026",
        title: "Cozy luxury in the snow",
        comment: "Swimming outside in the steaming pool with snow falling on your shoulders while gazing at the Alps is completely unforgettable."
      }
    ]
  },
  {
    id: "se-106",
    name: "The Manhattan Highline Reserve",
    tagline: "Sleek contemporary penthouse living high above the Chelsea art district.",
    city: "New York",
    country: "United States",
    address: "540 W 26th Street, Chelsea, New York, NY 10001",
    destinationKey: "new york",
    propertyType: "City Hotel",
    starRating: 5,
    ratingScore: 9.5,
    ratingCategory: "Superb",
    reviewCount: 710,
    pricePerNight: 510,
    discountPercent: 10,
    featured: true,
    badges: ["Skyline Views", "Central Location"],
    images: [
      "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Rooftop Glass Swimming Pool",
      "Skyline Cocktail Lounge",
      "Free High-Speed WiFi",
      "Equinox-equipped Gym",
      "Valet Parking",
      "Pet Friendly",
      "24/7 Concierge",
      "Art Gallery Access"
    ],
    description: "Floating over Manhattan's iconic elevated Highline Park, this architectural gem features floor-to-ceiling soundproof acoustic glass walls framing panoramic Hudson River sunsets and the Empire State Building.",
    highlights: [
      "Rooftop infinity pool with 360° Manhattan skyline",
      "In-room mixology bar & vinyl turntable collection",
      "Private VIP access to Chelsea art galleries",
      "Tesla city chauffeur car service"
    ],
    categoryScores: {
      cleanliness: 9.8,
      comfort: 9.7,
      location: 9.9,
      service: 9.5,
      value: 9.0
    },
    rooms: [
      {
        id: "rm-106-a",
        name: "Hudson River Horizon King",
        pricePerNight: 510,
        maxGuests: 2,
        bedType: "1 Custom Plush King Bed",
        sizeSqFt: 460,
        view: "Hudson River Sunset",
        perks: ["Floor-to-Ceiling Windows", "Nespresso Atelier", "Dyson Supersonic Amenities", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: "rm-106-b",
        name: "The Empire Corner Penthouse",
        pricePerNight: 880,
        maxGuests: 3,
        bedType: "1 Master King + 1 Lounge Sofa",
        sizeSqFt: 890,
        view: "Empire State & Midtown Skyline",
        perks: ["Private Wrap Balcony", "Complimentary Evening Cocktails", "Spa Soaking Tub", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-7",
        author: "Devon Reed",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 9.5,
        date: "September 15, 2026",
        title: "Best views in NYC!",
        comment: "Watching the sun go down over the Hudson River from bed with city lights sparkling was magical. The staff made our anniversary trip exceptional."
      }
    ]
  },
  {
    id: "se-107",
    name: "Canaves Oia Cliffside Suites",
    tagline: "Whitewashed Aegean caves carved into volcanic cliffs overlooking the blue caldera.",
    city: "Santorini",
    country: "Greece",
    address: "Oia Village, Santorini 84702, Cyclades, Greece",
    destinationKey: "santorini",
    propertyType: "Boutique Hotel",
    starRating: 5,
    ratingScore: 9.9,
    ratingCategory: "Exceptional",
    reviewCount: 520,
    pricePerNight: 470,
    discountPercent: 0,
    featured: false,
    badges: ["Caldera View", "Romantic Pick"],
    images: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Caldera Infinity Pool",
      "Private Balcony Jacuzzi",
      "Free High-Speed WiFi",
      "Greek Gourmet Breakfast",
      "Sunset Wine Tastings",
      "Catamaran Yacht Charters",
      "24/7 Concierge",
      "Airport Transfer"
    ],
    description: "Carved into the dramatic volcanic cliffs of Oia, Canaves Suites offer an unforgettable cycladic haven. With sun-drenched private terraces, private hydro-massage pools, and uninterrupted front-row seats to the world's most celebrated sunsets.",
    highlights: [
      "Private heated plunge pool carved into volcanic stone",
      "Champagne sunset breakfast served daily on your private veranda",
      "Private luxury catamaran sunset cruise included for stays of 3+ nights",
      "Intimate cave spa sanctuary"
    ],
    categoryScores: {
      cleanliness: 10.0,
      comfort: 9.9,
      location: 10.0,
      service: 9.9,
      value: 9.3
    },
    rooms: [
      {
        id: "rm-107-a",
        name: "Cave Suite with Caldera Plunge Pool",
        pricePerNight: 470,
        maxGuests: 2,
        bedType: "1 Queen Built-In Bed",
        sizeSqFt: 510,
        view: "Full Santorini Caldera & Volcano",
        perks: ["Private Heated Whirlpool", "Organic Greek Breakfast", "Welcome Champagne", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-8",
        author: "Chloe Dubois",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 10,
        date: "October 22, 2026",
        title: "Perfection in Oia",
        comment: "No photo can prepare you for how breathtaking this place is in person. The cave plunge pool overlooking the Aegean Sea is sheer bliss."
      }
    ]
  },
  {
    id: "se-108",
    name: "Villa d'Este Amalfi Heritage Estate",
    tagline: "Pastel Italian villa terraced into lemon groves high over the Mediterranean sea.",
    city: "Amalfi Coast",
    country: "Italy",
    address: "Via Panoramica 12, Positano, Salerno 84017, Italy",
    destinationKey: "amalfi coast",
    propertyType: "Luxury Resort",
    starRating: 5,
    ratingScore: 9.7,
    ratingCategory: "Exceptional",
    reviewCount: 340,
    pricePerNight: 530,
    discountPercent: 10,
    featured: false,
    badges: ["Historic Villa", "Sea Views"],
    images: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Seaside Terraced Pool",
      "Private Boat Dock & Riva Speedboats",
      "Lemon Orchard Gardens",
      "Free High-Speed WiFi",
      "Michelin Star Italian Trattoria",
      "Breakfast Included",
      "Valet Parking",
      "Wine Cellar"
    ],
    description: "Perched along the iconic cliff edges of Positano, this restored 18th-century noble palazzo is surrounded by fragrant lemon groves and bougainvillea. Experience timeless Italian dolce vita with private Riva speedboat rides across Capri and candlelit cliffside dinners.",
    highlights: [
      "Private Riva speedboat excursions to Capri & hidden sea caves",
      "Terraced saltwater pool overlooking the Gulf of Salerno",
      "Cooking masterclasses with heritage Italian chefs",
      "Antique frescoes and hand-painted Vietri ceramic tiles"
    ],
    categoryScores: {
      cleanliness: 9.8,
      comfort: 9.8,
      location: 9.9,
      service: 9.7,
      value: 9.2
    },
    rooms: [
      {
        id: "rm-108-a",
        name: "Classic Positano Sea View Suite",
        pricePerNight: 530,
        maxGuests: 2,
        bedType: "1 Antique King Bed",
        sizeSqFt: 540,
        view: "Positano Clifftop & Sea",
        perks: ["Private Balcony", "Fresh Lemon Basket", "Free Breakfast", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-9",
        author: "Marco Rossi",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 9.8,
        date: "September 08, 2026",
        title: "True Dolce Vita",
        comment: "The scent of lemon trees and the sea breeze from our balcony made every single second magical. Dining on the terrace at twilight was unforgettable."
      }
    ]
  },
  {
    id: "se-109",
    name: "The Royal Mirage Desert Oasis & Dunes",
    tagline: "Arabian royal palatial grandeur amidst rolling golden sand dunes and private oasis pools.",
    city: "Dubai",
    country: "United Arab Emirates",
    address: "Al Qudra Desert Reserve, Dubai, United Arab Emirates",
    destinationKey: "dubai",
    propertyType: "Luxury Resort",
    starRating: 5,
    ratingScore: 9.6,
    ratingCategory: "Superb",
    reviewCount: 610,
    pricePerNight: 490,
    discountPercent: 15,
    featured: false,
    badges: ["Desert Oasis", "Private Pool"],
    images: [
      "https://images.unsplash.com/photo-1512958789358-4dacacbe09c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Private Desert Plunge Pool",
      "Falconry & Camel Treks",
      "Traditional Hammam & Spa",
      "Free High-Speed WiFi",
      "Starlit Bedouin Dining",
      "Airport Chauffeur",
      "Breakfast Included",
      "Infinity Pool"
    ],
    description: "Nestled within the Dubai Desert Conservation Reserve, The Royal Mirage combines timeless Bedouin opulence with hyper-modern ultra-luxury. Enjoy temperature-controlled private plunge pools, falconry experiences, and private gourmet dining under a canopy of desert stars.",
    highlights: [
      "Private infinity plunge pool looking out over endless rolling dunes",
      "Authentic Moroccan royal hammam spa rituals",
      "Dune safari excursions with vintage Land Rovers",
      "Private stargazing deck with resident astronomers"
    ],
    categoryScores: {
      cleanliness: 9.9,
      comfort: 9.8,
      location: 9.7,
      service: 9.8,
      value: 9.3
    },
    rooms: [
      {
        id: "rm-109-a",
        name: "Bedouin Oasis Suite",
        pricePerNight: 490,
        maxGuests: 2,
        bedType: "1 Custom Super King Bed",
        sizeSqFt: 750,
        view: "Endless Desert Dunes",
        perks: ["Private Plunge Pool", "Complimentary Desert Drive", "Breakfast Included", "Free Cancellation"],
        image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-10",
        author: "Tariq Al-Mansoor",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 9.7,
        date: "November 05, 2026",
        title: "Spectacular desert retreat",
        comment: "Total silence, golden dunes, incredible hospitality, and five-star luxury. Swimming in your pool while the desert sun sets is breathtaking."
      }
    ]
  },
  {
    id: "se-110",
    name: "The Mayfair Heritage & Garden Residence",
    tagline: "Quintessential British aristocratic luxury steps from Hyde Park and Bond Street.",
    city: "London",
    country: "United Kingdom",
    address: "18 Berkeley Square, Mayfair, London W1J 6BQ, UK",
    destinationKey: "london",
    propertyType: "City Hotel",
    starRating: 5,
    ratingScore: 9.7,
    ratingCategory: "Exceptional",
    reviewCount: 540,
    pricePerNight: 520,
    discountPercent: 0,
    featured: false,
    badges: ["Mayfair Prime", "Historic"],
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Traditional English Afternoon Tea",
      "Private Garden Courtyard",
      "Cocktail Speakeasy Bar",
      "Free High-Speed WiFi",
      "Valet Parking",
      "Pet Friendly",
      "24/7 Concierge",
      "Fitness Studio"
    ],
    description: "Occupying an iconic Georgian townhouse on Berkeley Square, The Mayfair Heritage exudes timeless British refinement. Featuring velvet-draped drawing rooms, roaring fireplaces, bespoke butler service, and Michelin-starred British gastronomy.",
    highlights: [
      "Award-winning traditional afternoon tea lounge",
      "Walking distance to Hyde Park, Buckingham Palace & Bond Street",
      "Bespoke Savile Row tailor styling sessions available",
      "Underground speakeasy with vintage Scotch collection"
    ],
    categoryScores: {
      cleanliness: 9.8,
      comfort: 9.8,
      location: 9.9,
      service: 9.7,
      value: 9.2
    },
    rooms: [
      {
        id: "rm-110-a",
        name: "Mayfair Courtyard King",
        pricePerNight: 520,
        maxGuests: 2,
        bedType: "1 Hand-Tufted Royal King Bed",
        sizeSqFt: 440,
        view: "Private Berkeley Courtyard",
        perks: ["Italian Marble Bathroom", "Complimentary High Tea", "Free Cancellation", "Dyson Amenities"],
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=700&q=80"
      }
    ],
    reviews: [
      {
        id: "rev-11",
        author: "Sarah Jenkins",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 9.8,
        date: "October 11, 2026",
        title: "British hospitality at its finest",
        comment: "The afternoon tea was divine, the room was whisper-quiet despite being in the center of Mayfair, and the concierges got us reservations anywhere we wanted."
      }
    ]
  }
];

// Featured curated destinations for homepage
const FEATURED_DESTINATIONS = [
  {
    name: "Paris",
    country: "France",
    key: "paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "128 Luxury Stays",
    tagline: "Romance, haute cuisine & historic grandeur"
  },
  {
    name: "Bali",
    country: "Indonesia",
    key: "bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "214 Tropical Villas",
    tagline: "Clifftop sanctuaries, emerald terraces & ocean breeze"
  },
  {
    name: "Kyoto",
    country: "Japan",
    key: "kyoto",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "86 Serene Ryokans",
    tagline: "Bamboo forests, thermal onsens & ancient rituals"
  },
  {
    name: "Maldives",
    country: "Maldives",
    key: "maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "94 Overwater Paradises",
    tagline: "Turquoise lagoons & secluded stilt architecture"
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    key: "swiss alps",
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "72 Alpine Chalets",
    tagline: "Snow-capped peaks, fireplaces & thermal pools"
  },
  {
    name: "New York",
    country: "United States",
    key: "new york",
    image: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=700&q=80",
    propertiesCount: "165 Skyline Hotels",
    tagline: "World-class art, vibrant energy & skyline views"
  }
];

// Valid promo discount codes
const PROMO_CODES = {
  "STAYEASE10": { discountPercent: 10, label: "10% Welcome Discount" },
  "LUXURY20": { discountPercent: 20, label: "20% Premium Stays Discount" },
  "EARLYBIRD": { discountPercent: 15, label: "15% Early Explorer Discount" }
};
