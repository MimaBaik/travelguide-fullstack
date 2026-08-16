import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Destination from "../models/Destination.js";
import Hotel from "../models/Hotel.js";
import Food from "../models/Food.js";
import Article from "../models/Article.js";

const destinations = [
  {
    name: "Pantai Pandawa",
    location: "Nusa Penida, Bali",
    rating: 4.8,
    reviews: 230,
    ticket: "Rp10.000",
    category: "Wisata Alam",
    hours: "Buka 24 Jam",
    bestFor: "Foto & Hiking",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Pantai Pandawa merupakan salah satu pantai tersembunyi yang terletak di balik tebing kapur di kawasan selatan Bali. Untuk mencapai pantai ini, pengunjung akan melewati jalan yang diapit oleh tebing-tebing tinggi yang dihiasi patung-patung tokoh Pandawa Lima, sehingga pantai ini dinamakan Pantai Pandawa. Pasir putih yang lembut dan air laut yang jernih kebiruan menjadikan pantai ini favorit untuk bersantai, berjemur, maupun bermain olahraga air seperti banana boat dan parasailing.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
    lat: -8.8537,
    lng: 115.1907,
  },
  {
    name: "Bali",
    location: "Bali",
    rating: 4.9,
    reviews: 5120,
    ticket: "Gratis",
    category: "Wisata Alam",
    hours: "Buka 24 Jam",
    bestFor: "Liburan Keluarga",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Bali adalah destinasi wisata paling populer di Indonesia, terkenal dengan pantai-pantainya yang indah, sawah berundak, pura-pura bersejarah, dan budaya yang kaya.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
    lat: -8.4095,
    lng: 115.1889,
  },
 {
  name: "Jakarta",
  location: "Jakarta",
  rating: 4.7,
  reviews: 3890,
  ticket: "Rp15.000",
  category: "Budaya",
  hours: "08.00 - 17.00",
  bestFor: "Wisata Budaya",
  image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200&q=80",
  gallery: [
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&q=80",
    "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=600&q=80",
    "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?w=600&q=80",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80",
  ],
  description:
    "Jakarta merupakan ibu kota Indonesia yang memadukan sejarah, budaya, dan kehidupan modern. Kota ini menawarkan destinasi ikonik seperti Monumen Nasional (Monas), Kota Tua, Museum Nasional, serta beragam kuliner dan pusat hiburan yang menjadi daya tarik wisata.",
  facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
  lat: -6.175392,
  lng: 106.827153,
},
  {
    name: "Labuan Bajo",
    location: "Nusa Tenggara Timur",
    rating: 4.9,
    reviews: 2140,
    ticket: "Rp150.000",
    category: "Wisata Alam",
    hours: "06.00 - 18.00",
    bestFor: "Diving & Snorkeling",
    image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
    ],
    description:
      "Labuan Bajo merupakan gerbang menuju Taman Nasional Komodo dan pulau-pulau eksotis seperti Pulau Padar dan Pink Beach. Terkenal dengan spot diving kelas dunia.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
    lat: -8.4863,
    lng: 119.889,
  },
  {
    name: "Raja Ampat",
    location: "Papua Barat",
    rating: 5.0,
    reviews: 980,
    ticket: "Rp250.000",
    category: "Wisata Alam",
    hours: "Buka 24 Jam",
    bestFor: "Diving Terbaik Dunia",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Raja Ampat dikenal sebagai surga bawah laut terbaik di dunia dengan keanekaragaman hayati laut tertinggi.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Spot Foto"],
    lat: -0.2338,
    lng: 130.5217,
  },
  {
    name: "Pantai Melasti",
    location: "Uluwatu, Bali",
    rating: 4.7,
    reviews: 1560,
    ticket: "Rp15.000",
    category: "Wisata Alam",
    hours: "Buka 24 Jam",
    bestFor: "Sunset & Foto",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Pantai Melasti menawarkan tebing kapur putih yang megah berpadu dengan air laut biru jernih.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Spot Foto"],
    lat: -8.839,
    lng: 115.159,
  },
  {
    name: "Nusa Dua",
    location: "Bali",
    rating: 4.6,
    reviews: 2780,
    ticket: "Gratis",
    category: "Wisata Alam",
    hours: "Buka 24 Jam",
    bestFor: "Keluarga & Resort",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cddff9?w=600&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Nusa Dua adalah kawasan wisata terpadu dengan pantai berpasir putih yang tenang, dikelilingi resort dan hotel mewah.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
    lat: -8.7997,
    lng: 115.228,
  },
  {
    name: "Uluwatu",
    location: "Bali",
    rating: 4.8,
    reviews: 3320,
    ticket: "Rp50.000",
    category: "Budaya",
    hours: "09.00 - 19.00",
    bestFor: "Sunset & Tari Kecak",
    image: "https://images.unsplash.com/photo-1518544866330-4d6b7ba0c5c3?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518544866330-4d6b7ba0c5c3?w=600&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80",
    ],
    description:
      "Pura Uluwatu berdiri megah di atas tebing setinggi 70 meter menghadap Samudra Hindia, terkenal dengan pertunjukan Tari Kecak saat matahari terbenam.",
    facilities: ["Parkir Area", "Toilet", "Warung", "Mushola", "Spot Foto"],
    lat: -8.8291,
    lng: 115.0849,
  },
];

const hotels = [
  {
    name: "AYANA Resort Bali",
    location: "Jimbaran, Bali",
    rating: 4.9,
    price: "Rp3.500.000",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
  },
  {
    name: "The Ritz Carlton",
    location: "Nusa Dua, Bali",
    rating: 4.8,
    price: "Rp4.200.000",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
  },
  {
    name: "Bvlgari Resort Bali",
    location: "Uluwatu, Bali",
    rating: 5.0,
    price: "Rp8.900.000",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    name: "Hotel Mulia Senayan",
    location: "Jakarta",
    rating: 4.7,
    price: "Rp1.800.000",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
  },
];

const foods = [
  {
    name: "Rendang Sapi",
    location: "Sumatera Barat",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
  },
  {
    name: "Rawon",
    location: "Jawa Timur",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80",
  },
  {
    name: "Sate Madura",
    location: "Jawa Timur",
    image: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=800&q=80",
  },
  {
    name: "Bakso Sapi",
    location: "Jawa Tengah",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80",
  },
];

const articles = [
  {
    title: "7 Pantai Terindah Indonesia",
    category: "Wisata",
    date: "12 Agustus 2026",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
    isRelated: false,
  },
  {
    title: "Kuliner Khas Yogyakarta",
    category: "Kuliner",
    date: "8 Agustus 2026",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
    isRelated: false,
  },
  {
    title: "Tradisi Unik Indonesia",
    category: "Rekomendasi",
    date: "3 Agustus 2026",
    image: "https://images.unsplash.com/photo-1518544866330-4d6b7ba0c5c3?w=800&q=80",
    isRelated: false,
  },
  {
    title: "Tips Liburan Hemat",
    category: "Tips",
    date: "29 Juli 2026",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
    isRelated: false,
  },
  {
    title: "Tips Berkunjung ke Pantai Pandawa",
    category: "Tips",
    date: "10 Agustus 2026",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    isRelated: true,
  },
 {
  title: "Itinerary 3 Hari di Nusa Penida",
  category: "Wisata",
  date: "5 Agustus 2026",
  image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&q=80",
  isRelated: true,
},
  {
    title: "Kuliner Enak di Nusa Penida",
    category: "Kuliner",
    date: "1 Agustus 2026",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80",
    isRelated: true,
  },
  {
    title: "Rekomendasi Villa Terbaik",
    category: "Rekomendasi",
    date: "27 Juli 2026",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    isRelated: true,
  },
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    Destination.deleteMany({}),
    Hotel.deleteMany({}),
    Food.deleteMany({}),
    Article.deleteMany({}),
  ]);

  await Destination.insertMany(destinations);
  await Hotel.insertMany(hotels);
  await Food.insertMany(foods);
  await Article.insertMany(articles);

  console.log("Seed data berhasil dimasukkan ke MongoDB.");
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Gagal seed data:", err);
  process.exit(1);
});
