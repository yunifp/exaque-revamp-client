import React from "react";
// Import halaman yang SUDAH ADA saja
import Home from "./pages/v2027/Home2027";
import ExaqueEnterprise from "./pages/v2027/ExaqueEnterprise";
import AntrePintar from "./pages/v2027/AntrePintar";
import SolusiManajemenAntrean from "./pages/v2027/solusi/SolusiManajemenAntrean";
import SolusiManajemenPerjalanan from "./pages/v2027/solusi/SolusiManajemenPerjalanan";
import SolusiBranchIntelligence from "./pages/v2027/solusi/SolusiBranchIntelligence";
import SolusiManagedServices from "./pages/v2027/solusi/SolusiManagedServices";
import SolusiBusinessSupport from "./pages/v2027/solusi/SolusiBusinessSupport";
import InformasiTentangExaque from "./pages/v2027/informasi/InformasiTentangExaque";
import InformasiStudiKasus from "./pages/v2027/informasi/InformasiStudiKasus";
import InformasiIndustri from "./pages/v2027/informasi/InformasiIndustri";
import InformasiBlog from "./pages/v2027/informasi/InformasiBlog";
import InformasiFaq from "./pages/v2027/informasi/InformasiFaq";
import Kontak2027 from "./pages/v2027/Kontak2027";
import PanduanSistemManajemenAntrean from "./pages/PanduanSistemManajemenAntrean";
import PanduanKeandalanAntreanPonsel from "./pages/PanduanKeandalanAntreanPonsel";
import ManagedServices from "./pages/ManagedServices";
import ExaqueManagedService from "./pages/ExaqueManagedService";


// --- Helper untuk membuat struktur route ---
const createRoute = (path, element, meta) => ({
  path,
  element,
  meta
});

// --- DAFTAR ROUTE (Hanya yang penting dulu) ---
export const routes = [
  createRoute("/", <Home />, {
    title: "Beranda",
    description: "Solusi manajemen antrean dan pengalaman pelanggan enterprise.",
    keywords: "home, dashboard, antrean, queue"
  }),
  
  createRoute("/informasi/tentang-exaque", <InformasiTentangExaque />, {
    title: "Tentang Exaque",
    description: "Profil perusahaan, visi misi, dan sejarah Exaque.",
    keywords: "profil, perusahaan, sejarah, visi misi"
  }),
  createRoute("/kontak", <Kontak2027 />, {
    title: "Hubungi Kami",
    description: "Hubungi sales atau support teknis kami.",
    keywords: "kontak, lokasi, email, telepon, sales, support"
  }),
  createRoute("/informasi/faq", <InformasiFaq />, {
    title: "FAQ",
    description: "Pertanyaan yang sering diajukan seputar produk dan layanan.",
    keywords: "tanya jawab, help, bantuan, cara kerja"
  }),
  createRoute("/informasi/blog", <InformasiBlog />, { title: "Blog", description: "Indeks artikel dan wawasan.", keywords: "blog, artikel" }),
  createRoute("/informasi/studi-kasus", <InformasiStudiKasus />, { title: "Studi Kasus Mobile Ticket Indosat", description: "Transformasi pengambilan nomor antrean di jaringan gerai Indosat menjadi tiket ponsel berbasis web yang terintegrasi dengan Orchestra.", keywords: "klien, portfolio, studi kasus, indosat, mobile ticket, orchestra, 220 gerai, nol insiden" }),
  createRoute("/informasi/industri", <InformasiIndustri />, { title: "Industri", description: "Solusi layanan untuk berbagai sektor industri.", keywords: "industri, perbankan, multifinance, asuransi, telekomunikasi" }),
  createRoute("/solusi/manajemen-antrean", <SolusiManajemenAntrean />, { title: "Manajemen Antrean", description: "Solusi manajemen antrean cabang.", keywords: "manajemen antrean, connected" }),
  createRoute("/solusi/manajemen-perjalanan-pelanggan", <SolusiManajemenPerjalanan />, { title: "Manajemen Perjalanan Pelanggan", description: "Customer Journey Management Exaque.", keywords: "customer journey management" }),
  createRoute("/solusi/branch-intelligence", <SolusiBranchIntelligence />, { title: "Branch Intelligence", description: "Analitik dan pengukuran kinerja cabang.", keywords: "branch intelligence, measured, analitik cabang" }),
  createRoute("/solusi/managed-services", <SolusiManagedServices />, { title: "Managed Services", description: "Pengelolaan infrastruktur dan dukungan sistem cabang.", keywords: "managed services, sla" }),
  createRoute("/solusi/business-support", <SolusiBusinessSupport />, { title: "Business Support", description: "Dukungan pemanfaatan data layanan cabang.", keywords: "business support, evaluasi layanan" }),
  createRoute("/sistem-manajemen-antrian", <PanduanSistemManajemenAntrean />, {
    title: "Sistem Manajemen Antrian: Pengertian, Cara Kerja, Manfaat, dan Penerapannya di Berbagai Industri",
    description: "Pelajari sistem manajemen antrian, mulai dari pengertian, cara kerja, manfaat, fitur, hingga penerapannya di berbagai industri untuk meningkatkan kualitas layanan.",
    keywords: "panduan, sistem antrian, manajemen antrian, queue management"
  }),
  createRoute("/exaque-managed-branch-performance", <ManagedServices />, {
    title: "Exaque Managed Branch Performance",
    description: "Pantau performa dan kualitas layanan setiap cabang melalui data serta laporan berkala dengan exaque managed branch performance.",
    keywords: "managed service, branch performance, perbankan, sla, csat"
  }),
  createRoute("/exaque-managed-service", <ExaqueManagedService />, {
    title: "Exaque Managed Service",
    description: "Performa cabang terpantau. Masalah layanan ditindaklanjuti dengan Exaque Managed Service.",
    keywords: "exaque managed service, performa cabang, antrean, sla, monitoring cabang"
  }),
  createRoute("/panduan-keandalan-antrean-ponsel", <PanduanKeandalanAntreanPonsel />, {
    title: "Cara memilih antrean ponsel yang andal | Exaque",
    description: "Pelajari cara memilih antrean ponsel yang andal melalui empat area evaluasi: status antrean, pemanggilan, gangguan koneksi, dan dukungan operasional.",
    keywords: "panduan antrean ponsel, mobile ticket, evaluasi antrean, keandalan antrean, exaque"
  }),
  createRoute("/produk/exaque-enterprise", <ExaqueEnterprise />, {
    title: "Exaque Enterprise — Satu Sistem Antrean untuk Jaringan Cabang Anda",
    description: "Kelola janji temu, kedatangan langsung, antrean, pelayanan, hingga umpan balik pelanggan berbasis Orchestra dan Branch Performance.",
    keywords: "exaque enterprise, orchestra, customer journey management, branch performance, branch intelligence, sistem antrean, janji temu"
  }),
  createRoute("/produk/antrepintar", <AntrePintar />, {
    title: "AntrePintar® — Sistem Antrean Hybrid Praktis | Exaque",
    description: "Sistem manajemen antrean hybrid yang terkelola mulai dari satu cabang dengan Exaque Hub, Pintar Mobile, Pintar Counter, dan Pintar Panel.",
    keywords: "antrepintar, exaque hub, sistem antrean praktis, pintar mobile, pintar counter, pintar panel, kios antrean, hybrid"
  }),
];