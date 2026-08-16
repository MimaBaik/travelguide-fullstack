import rendangImg from "../assets/foods/rendang.jpg";
import rawonImg from "../assets/foods/rawon.jpg";
import sateMaduraImg from "../assets/foods/sate-madura.jpg";
import baksoImg from "../assets/foods/bakso.jpg";
import gudegImg from "../assets/foods/gudeg.jpg";
import nasiGorengImg from "../assets/foods/nasi-goreng.jpg";
import esCendolImg from "../assets/foods/es-cendol.jpg";
import kleponImg from "../assets/foods/klepon.jpg";

const foods = [
  {
    id: 1,
    name: "Rendang Sapi",
    location: "Sumatera Barat",
    category: "Makanan Berat",
    price: "Rp25.000 - Rp45.000",
    description:
      "Daging sapi yang dimasak perlahan dengan santan dan rempah khas Minang hingga bumbu meresap sempurna dan teksturnya empuk.",
    image: rendangImg,
  },
  {
    id: 2,
    name: "Rawon",
    location: "Jawa Timur",
    category: "Makanan Berat",
    price: "Rp20.000 - Rp35.000",
    description:
      "Sup daging sapi berkuah hitam pekat dari kluwek, disajikan dengan tauge pendek, sambal, dan kerupuk udang.",
    image: rawonImg,
  },
  {
    id: 3,
    name: "Sate Madura",
    location: "Jawa Timur",
    category: "Makanan Berat",
    price: "Rp15.000 - Rp30.000",
    description:
      "Sate ayam atau kambing dengan bumbu kacang manis gurih khas Madura, dibakar di atas arang hingga harum.",
    image: sateMaduraImg,
  },
  {
    id: 4,
    name: "Bakso Sapi",
    location: "Jawa Tengah",
    category: "Makanan Berat",
    price: "Rp12.000 - Rp25.000",
    description:
      "Bola daging sapi kenyal dalam kuah kaldu hangat, dilengkapi mie, tahu, dan taburan bawang goreng.",
    image: baksoImg,
  },
  {
    id: 5,
    name: "Gudeg",
    location: "Yogyakarta",
    category: "Makanan Berat",
    price: "Rp18.000 - Rp30.000",
    description:
      "Nangka muda dimasak manis dengan santan dan gula jawa, disajikan bersama ayam, telur, dan sambal krecek.",
    image: gudegImg,
  },
  {
    id: 6,
    name: "Nasi Goreng",
    location: "Seluruh Indonesia",
    category: "Makanan Berat",
    price: "Rp15.000 - Rp30.000",
    description:
      "Nasi yang digoreng dengan bumbu kecap, bawang, dan cabai, disajikan dengan telur mata sapi dan kerupuk.",
    image: nasiGorengImg,
  },
  {
    id: 7,
    name: "Es Cendol",
    location: "Jawa Barat",
    category: "Minuman",
    price: "Rp8.000 - Rp15.000",
    description:
      "Minuman segar berbahan tepung beras hijau, santan, dan gula merah cair, cocok dinikmati saat cuaca panas.",
    image: esCendolImg,
  },
  {
    id: 8,
    name: "Klepon",
    location: "Jawa",
    category: "Camilan",
    price: "Rp5.000 - Rp12.000",
    description:
      "Kue bola dari tepung ketan berisi gula merah cair, dibalut parutan kelapa, camilan tradisional yang manis legit.",
    image: kleponImg,
  },
];

export default foods;
