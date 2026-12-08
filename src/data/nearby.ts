import { nearbyVisit } from "./nearby-visit";
import { nearbyDetails } from "./nearby-details";
import { mandehBoatPlaces } from "./mandeh-boat";
import { mandehPlaces } from "./mandeh";
import type { Topic } from "./topic-types";

const entries: Array<{ slug: string; name: string; area: string; photo: string; source: string; contact?: string; id: string[]; en: string[]; related: string[] }> = [
  {
    slug: "air-terjun-timbulun", name: "Air Terjun Timbulun", area: "Jalan Air Duku, Painan Timur, IV Jurai",
    photo: "timbulun.jpg", source: "https://jadesta.kemenpar.go.id/desa/air_terjun_timbulun_painan_timur_painan",
    contact: "Dinas Pariwisata Daerah · https://sisparnas.kemenpar.go.id/p/38697",
    id: [
      "Dari pesisir Painan, beralih ke lembah sungai di Painan Timur untuk melihat Air Terjun Timbulun.",
      "Ikuti Jalan Air Duku menuju gapura wisata di Painan Timur. Jadesta mencatat jarak sekitar satu kilometer dari gapura ke air terjun. Mulai dari gapura agar peta tidak mengarahkan kendaraan langsung ke titik air terjun.",
      "Perhatikan aliran sungai dan ikan larangan dari tepian. Untuk foto, gunakan tepian yang kering dan masukkan bebatuan di latar depan agar skala air terjun terlihat.",
      "Datang pada siang hari dan tanyakan kondisi jalur sebelum berjalan dari gapura. Tanyakan tarif dan jam masuk di pintu wisata karena angka yang dipublikasikan di Jadesta dan Sisparnas berbeda.",
      "Jadesta mencantumkan area parkir dan musala. Siapkan air minum di Painan sebelum menuju Jalan Air Duku."
    ],
    en: [
      "Leave the Painan coast for the river valley in Painan Timur, where Timbulun Waterfall offers a change of scenery.",
      "Follow Jalan Air Duku to the visitor gateway in Painan Timur. Jadesta puts the waterfall about one kilometre beyond the gateway. Navigate to the gateway first so the map does not route your vehicle straight to the waterfall pin.",
      "Watch the river and its locally protected fish from the bank. For photographs, stand on dry ground and use the rocks in the foreground to show the scale of the falls.",
      "Visit in daylight and ask about the trail before walking from the gate. Check the admission price and hours at the entrance, since the figures published by Jadesta and Sisparnas differ.",
      "Jadesta lists parking and a prayer room. Pick up drinking water in Painan before heading to Jalan Air Duku."
    ],
    related: ["air-terjun-bayang-sani", "dari-pusat-painan"],
  },
  {
    slug: "air-terjun-bayang-sani", name: "Air Terjun Bayang Sani", area: "Koto Baru, Koto Berapak, Bayang",
    photo: "bayang-sani.jpg", source: "https://berita.pesisirselatankab.go.id/berita/detail/wisata-air-terjun-bayang-sani-salah-satu-ikon-destinasi-wisata-terbaik-di-pesisir-selatan-",
    id: [
      "Air Terjun Bayang Sani mengalir bertingkat di kawasan Koto Baru, di pedalaman Kecamatan Bayang.",
      "Dari Painan, ambil arah Bayang dan gunakan nama Koto Baru atau Koto Berapak saat mencari akses menuju air terjun. Mulailah dari pintu wisata dan ikuti jalur pengunjung.",
      "Mulai dari tingkat yang paling mudah dijangkau. Ambil foto lanskap dari bagian jalur yang kering untuk menangkap cabang aliran dan pepohonan di sekitarnya.",
      "Utamakan kunjungan siang hari. Tanyakan jam masuk, tarif dan kondisi jalur di pintu wisata sebelum naik ke tingkat berikutnya.",
      "Jika ingin menggabungkan dua lokasi, jadikan Jembatan Akar sebagai pemberhentian berikutnya di Puluik-Puluik."
    ],
    en: [
      "Bayang Sani Waterfall flows down several tiers near Koto Baru, inland in Bayang district.",
      "From Painan, head toward Bayang and include Koto Baru or Koto Berapak when searching for the waterfall approach. Start at the visitor entrance and follow the marked visitor route.",
      "Start at the most accessible tier. Frame the branching flow and surrounding trees from a dry section of the path.",
      "Visit in daylight. Ask about hours, admission and trail conditions at the entrance before continuing to a higher tier.",
      "For a two-stop outing, continue to the living root bridge at Puluik-Puluik after the waterfall."
    ],
    related: ["jembatan-akar-bayang", "air-terjun-timbulun"],
  },
  {
    slug: "jembatan-akar-bayang", name: "Jembatan Akar Bayang", area: "Puluik-Puluik, IV Nagari Bayang Utara",
    photo: "jembatan-akar.jpg", source: "https://berita.pesisirselatankab.go.id/berita/detail/jembatan-akar-bayang-ketika-alam-dan-budaya-bertaut-dalam-harmoni",
    contact: "Herman · https://sisparnas.kemenpar.go.id/p/38650",
    id: [
      "Akar beringin hidup yang dijalin warga menghubungkan dua tepian Sungai Bayang di Puluik-Puluik.",
      "Berangkat dari Painan menuju Bayang Utara, lalu arahkan peta ke Jembatan Akar di Puluik-Puluik. Dari area masuk, dekati jembatan melalui jalur pengunjung sebelum memutuskan untuk menyeberang.",
      "Lihat anyaman akar dari tepi terlebih dahulu. Dari sisi jalur masuk, ambil foto menyamping agar akar dan sungai sama-sama tampak.",
      "Tanyakan jam kunjungan dan tarif kepada petugas. Ikuti batas jumlah pengunjung dan arahan penyeberangan yang berlaku saat tiba.",
      "Gunakan alas kaki dengan daya cengkeram baik. Jadesta mencantumkan parkir dan tempat makan di desa wisata Puluik-Puluik."
    ],
    en: [
      "Living banyan roots woven by local residents span the Bayang River at Puluik-Puluik.",
      "Drive from Painan toward Bayang Utara and navigate to the root bridge at Puluik-Puluik. From the entrance, follow the visitor path to the bridge before deciding whether to cross.",
      "Inspect the woven roots from the bank first. From the approach, photograph the bridge from the side so both the roots and river are in frame.",
      "Ask staff about visiting hours and admission. Follow any limits on visitor numbers and the crossing instructions in force when you arrive.",
      "Wear shoes with good grip. Jadesta lists parking and places to eat in the Puluik-Puluik tourism village."
    ],
    related: ["air-terjun-bayang-sani", "air-terjun-timbulun"],
  },
  ...mandehPlaces,
  ...mandehBoatPlaces,
];

export const nearbyTopics: Topic[] = entries.map(({ slug, name, area, photo, source, contact, related, ...copy }) => {
  const details = nearbyDetails[slug];
  const visit = nearbyVisit[slug];
  const address = area + ", Kabupaten Pesisir Selatan, Sumatera Barat";
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(details.mapQuery ?? (name + ", " + address));
  function localize(lang: "id" | "en") {
    const id = lang === "id";
    const [lead, access, experience, admission, tips] = copy[lang];
    const [stewardship, background, observation, arrival, walk, photoTip, q, a] = details[lang];
    const practical = visit[lang];
    const mapLink = { label: id ? "Buka lokasi di Google Maps" : "Open location in Google Maps", href: map };
    return {
      visitHours: practical.hours,
      about: { stewardship, background, reference: details.reference },
      title: id ? name + " — Rute dan panduan kunjungan" : name + " — Directions and visitor guide",
      description: lead,
      h1: name,
      lead,
      updated: id ? "8 Desember 2026" : "8 December 2026",
      sections: [
        { title: id ? "Saran kunjungan" : "Planning your visit", paragraphs: [tips] },
        { title: id ? "Ciri khas tempat ini" : "What makes this place distinctive", paragraphs: [experience] },
        {
          title: id ? "Informasi dasar" : "Visitor information",
          facts: [
            { label: id ? "Jenis tempat" : "Type", value: practical.type },
            { label: id ? "Alamat" : "Address", value: address },
            { label: id ? "Akses masuk" : "Approach", value: arrival },
            { label: id ? "Fasilitas dan persiapan" : "Facilities and supplies", value: practical.facilities },
          ],
        },
        { title: id ? "Jam kunjungan" : "Visiting hours", paragraphs: [practical.hours] },
        {
          title: id ? "Tiket dan biaya" : "Admission and fares", paragraphs: [practical.price],
          link: visit.source ? { label: id ? "Rujukan informasi kunjungan" : "Visitor information source", href: visit.source } : undefined,
        },
        { title: id ? "Transportasi" : "Getting there", paragraphs: [access] },
        { title: id ? "Sejarah dan detail yang bisa diamati" : "History and details to look for", paragraphs: [observation] },
        { title: id ? "Urutan kunjungan" : "Visit in order", steps: [arrival, walk] },
        { title: id ? "Sebelum masuk atau menyeberang" : "Before entering or boarding", paragraphs: [admission] },
        { title: id ? "Sudut foto" : "Photo angles", paragraphs: [photoTip] },
        { title: id ? "Saran menginap" : "Where to stay", paragraphs: [practical.stay] },
        {
          anchor: "visitor-reviews",
          title: id ? "Ulasan pengunjung" : "Visitor reviews",
          link: { label: id ? "Lihat penilaian dan ulasan di Google Maps" : "See ratings and reviews on Google Maps", href: map },
        },
        { title: id ? "Alamat dan peta" : "Address and map", paragraphs: [address], link: mapLink },
      ],
      faqs: [
        { q: id ? "Di mana lokasinya?" : "Where is it?", a: area + ", Pesisir Selatan." },
        { q: id ? "Bagaimana cara menuju lokasi?" : "How do I get there?", a: access },
        { q: id ? "Kapan bisa berkunjung dan berapa biayanya?" : "When can I visit and what does it cost?", a: admission },
        { q: id ? "Dari mana sebaiknya mengambil foto?" : "Where should I take photographs?", a: experience },
        { q: id ? "Apa yang perlu diketahui sebelum berangkat?" : "What should I know before setting off?", a: tips },
        { q, a },
        { q: practical.practicalQuestion, a: practical.practicalAnswer },
        { q: id ? "Apa yang tersedia di lokasi?" : "What facilities are available?", a: practical.facilities },
      ],
      related: ["objek-sekitar", ...related],
    };
  }
  return { slug, group: "sekitar", linkTitle: { id: name, en: name }, id: localize("id"), en: localize("en"), place: { map, source, contact, photo: "/images/nearby/" + photo } };
});
