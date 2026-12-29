import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Outlet, Navigate } from "react-router-dom";
import { routes } from "./routes";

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
import Navbar2027 from "./components/v2027/Navbar2027";
import Footer2027 from "./components/v2027/Footer2027";
import { DemoModalProvider } from "./components/v2027/DemoModalContext";
import Product from "./pages/Product";
import JanjiTemuDigital from "./pages/JanjiTemuDigital";
import PerencanaanSumberDaya from "./pages/PerencanaanSumberDaya";
import MobileTicket from "./pages/MobileTicket";
import UmpanBalikPelanggan from "./pages/UmpanBalikPelanggan";
import BussinessIntelligence from "./pages/BussinessIntelligence";
import PesanOtomatis from "./pages/PesanOtomatis";
import KeamananSistem from "./pages/KeamananSistem";
import KiosLayananMandiri from "./pages/KiosLayananMandiri";
import TampilanPapanInformasiDigital from "./pages/TampilanPapanInformasiDigital";
import PengumumanSuaraOtomatis from "./pages/PengumumanSuaraOtomatis";
import DukunganPerangkatLunak from "./pages/DukunganPerangkatLunak";
import ManajemenPengunjung from "./pages/ManajemenPengunjung";
import SearchPage from "./pages/SearchPage";

import KisahPelanggan from "./pages/KisahPelangganPage";
import DetailKisahPelanggan from "./pages/DetailKisahPelanggan";
import Faq from "./pages/Faq";
import BlogPage from "./pages/BlogPage";
import DetailBlog from "./pages/DetailBlog";
import TentangKami from "./pages/TentangKami";
import PanduanSistemManajemenAntrean from "./pages/PanduanSistemManajemenAntrean";
import PanduanKeandalanAntreanPonsel from "./pages/PanduanKeandalanAntreanPonsel";
import ArchivedRedirect from "./pages/ArchivedRedirect";
import ManagedServices from "./pages/ManagedServices";
import ExaqueManagedService from "./pages/ExaqueManagedService";
import PesanCeo from "./pages/PesanCeo";

import Solusi from "./pages/Solution";
import ManajemenAntrean from "./pages/ManajemenAntrean";
import ManajemenPerjalananPelanggan from "./pages/ManajemenPerjalananPelanggan";
import ManajemenJadwalJanjiTemu from "./pages/ManajemenJadwalJanjiTemu";
import AntreanVirtual from "./pages/AntreanVirtual";
import RapatVirtual from "./pages/RapatVirtual";
import Integrasi from "./pages/Integration";
import Salesforce from "./pages/Salesforce";
import PowerBI from "./pages/PowerBI";

import KontakPage from "./pages/KontakPage";
import NotFoundPage from "./pages/NotFoundPage";
// --- KOMPONEN BARU UNTUK SCROLL KE ATAS ---

import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { AuthProvider, useAuth } from "./context/AuthContext";

import AdminLayout from "./pages/admin/Admin";
import Dashboard from "./components/admin/Dashboard";
import Artikel from "./pages/admin/Artikel";
import ArtikelForm from "./pages/admin/ArtikelForm";
import ArtikelPreview from "./pages/admin/ArtikelPreview";
import KisahPelangganForm from "./pages/admin/KisahPelangganForm";
import KategoriKisahPelanggan from "./pages/admin/KategoriKisah";
import Kategoriartikel from "./pages/admin/KategoriArtikel";
// Mengganti AdminKisahPelanggan dengan KisahPelanggan untuk admin route, 
// atau memastikan nama import konsisten
import AdminKisahPelanggan from "./pages/admin/KisahPelanggan"; 
import PermintaanPelanggan from "./pages/admin/PermintaanPelanggan";
import KisahPelangganPreview from "./pages/admin/KisahPelangganPreview";
import ChatbotFloating from "./components/common/ChatbotFloating";

const ScrollToTop = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          const navOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;
          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: "smooth",
          });
          return true;
        }
        return false;
      };

      // Run multiple attempts to handle dynamic layout and font/image loading
      scrollToTarget();
      const timer1 = setTimeout(scrollToTarget, 80);
      const timer2 = setTimeout(scrollToTarget, 250);
      const timer3 = setTimeout(scrollToTarget, 550);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return children;
};

const MainLayout = () => {
  const { pathname } = useLocation();
  const hideGlobalNavbar = pathname === "/exaque-managed-service";
  const hideFooter =
    pathname === "/exaque-managed-branch-performance" ||
    pathname === "/exaque-managed-service";
  return (
    <DemoModalProvider>
      {!hideGlobalNavbar && <Navbar2027 />}
      <main>
        <Outlet />
        <ChatbotFloating />
      </main>
      {!hideFooter && <Footer2027 />}
    </DemoModalProvider>
  );
};

const ProtectedRoute = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

const GuestRoute = () => {
  const { user } = useAuth();
  return !user ? <Outlet /> : <Navigate to="/admin/dashboard" replace />;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop>
          <Routes>
            {/* 1. ROUTE FRONTEND (MENGGUNAKAN MainLayout) */}
            <Route element={<MainLayout />}>
              {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
            ))}
              {/* Route Utama Produk/Halaman Statis */}
              <Route path="/" element={<Home />} />
              {/* Route Baru Website Exaque 2027 (Produk, Solusi, Informasi, Kontak) */}
              <Route path="/produk/exaque-enterprise" element={<ExaqueEnterprise />} />
              <Route path="/produk/antrepintar" element={<AntrePintar />} />
              <Route path="/solusi/manajemen-antrean" element={<SolusiManajemenAntrean />} />
              <Route path="/solusi/manajemen-perjalanan-pelanggan" element={<SolusiManajemenPerjalanan />} />
              <Route path="/solusi/branch-intelligence" element={<SolusiBranchIntelligence />} />
              <Route path="/solusi/managed-services" element={<SolusiManagedServices />} />
              <Route path="/solusi/business-support" element={<SolusiBusinessSupport />} />
              <Route path="/informasi/tentang-exaque" element={<InformasiTentangExaque />} />
              <Route path="/informasi/studi-kasus" element={<InformasiStudiKasus />} />
              <Route path="/informasi/industri" element={<InformasiIndustri />} />
              <Route path="/informasi/blog" element={<InformasiBlog />} />
              <Route path="/informasi/faq" element={<InformasiFaq />} />

              {/* Kompatibilitas & Redirect SEO URL Lama */}
              <Route path="/qmatic-orchestra" element={<Navigate to="/produk/exaque-enterprise" replace />} />
              <Route path="/janji-temu" element={<JanjiTemuDigital />} />
              <Route path="/perencanaan-sumber-daya" element={<PerencanaanSumberDaya />} />
              <Route path="/mobile-ticket" element={<MobileTicket />} />
              <Route path="/umpan-balik" element={<UmpanBalikPelanggan />} />
              <Route path="/business-intelligence" element={<BussinessIntelligence />} />
              <Route path="/pesan-otomatis" element={<PesanOtomatis />} />
              <Route path="/keamanan-sistem" element={<KeamananSistem />} />
              <Route path="/kios-layanan-mandiri" element={<KiosLayananMandiri />} />
              <Route path="/tampilan-papan-informasi-digital" element={<TampilanPapanInformasiDigital />} />
              <Route path="/pengumuman-suara-otomatis" element={<PengumumanSuaraOtomatis />} />
              <Route path="/dukungan-perangkat-lunak" element={<DukunganPerangkatLunak />} />
              <Route path="/tentang-exaque" element={<Navigate to="/informasi/tentang-exaque" replace />} />
              <Route path="/tentang-kami" element={<Navigate to="/informasi/tentang-exaque" replace />} />
              <Route path="/kontak" element={<Kontak2027 />} />
              <Route path="/demo" element={<Kontak2027 />} />
              <Route path="/pencarian" element={<SearchPage />} />

              {/* Route Solusi */}
              <Route path="/solusi" element={<Solusi />} />
              <Route path="/manajemen-antrean" element={<Navigate to="/solusi/manajemen-antrean" replace />} />
              <Route path="/manajemen-perjalanan-pelanggan" element={<Navigate to="/solusi/manajemen-perjalanan-pelanggan" replace />} />
              <Route path="/manajemen-jadwal-janji-temu" element={<ManajemenJadwalJanjiTemu />} />
              <Route path="/antrean-virtual" element={<AntreanVirtual />} />
              <Route path="/rapat-virtual" element={<RapatVirtual />} />
              <Route path="/manajemen-pengunjung" element={<ManajemenPengunjung />} />
              <Route path="/integrasi" element={<Integrasi />} />
              <Route path="/salesforce" element={<Salesforce />} />
              <Route path="/power-bi" element={<PowerBI />} />

              {/* Route Konten (Detail Blog & Story tetap kompatibel 100% dengan CMS) */}
              <Route path="/kisah-pelanggan" element={<InformasiStudiKasus />} />
              <Route path="/kisah-pelanggan/:slug" element={<DetailKisahPelanggan />} />
              <Route path="/blog" element={<InformasiBlog />} />
              <Route
                path="/blog/tiga-tahun-seluruh-gerai-nol-insiden-mobile-ticket-di-jaringan-layanan-nasional"
                element={<Navigate to="/informasi/studi-kasus" replace />}
              />
              <Route path="/blog/:slug" element={<DetailBlog />} />
              <Route path="/faq" element={<Navigate to="/informasi/faq" replace />} />
              <Route path="/sistem-manajemen-antrian" element={<PanduanSistemManajemenAntrean />} />
              <Route path="/panduan-keandalan-antrean-ponsel" element={<PanduanKeandalanAntreanPonsel />} />
              <Route path="/sistem-manajemen-antrean" element={<Navigate to="/sistem-manajemen-antrian" replace />} />
              <Route path="/panduan-sistem-manajemen-antrean" element={<Navigate to="/sistem-manajemen-antrian" replace />} />
              <Route path="/archived/*" element={<ArchivedRedirect />} />
              <Route path="/exaque-managed-branch-performance" element={<ManagedServices />} />
              <Route path="/exaque-managed-service" element={<ExaqueManagedService />} />
              <Route path="/pesan-dari-ceo" element={<PesanCeo />} />
              <Route path="/pesan-ceo" element={<Navigate to="/pesan-dari-ceo" replace />} />
              <Route path="/surat-ceo" element={<Navigate to="/pesan-dari-ceo" replace />} />
            </Route>
              <Route path="*" element={<NotFoundPage />} />

            {/* 2. ROUTE LOGIN (Guest Route) */}
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/lupa-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
            </Route>

            {/* 3. ROUTE ADMIN (Protected Route) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                
                <Route path="artikel" element={<Artikel />} />
                <Route path="kategori-artikel" element={<Kategoriartikel />} />
                <Route path="artikel/tambah" element={<ArtikelForm />} />
                <Route path="artikel/edit/:id" element={<ArtikelForm />} />
                 <Route path="artikel/preview/:id" element={<ArtikelPreview />} />
                <Route path="kisah-pelanggan/preview/:id" element={<KisahPelangganPreview />} />
                <Route path="kisah-pelanggan" element={<AdminKisahPelanggan />} /> 
                <Route path="kategori-kisah" element={<KategoriKisahPelanggan />} /> 
                <Route path="kisah-pelanggan/tambah" element={<KisahPelangganForm />} />
                <Route path="kisah-pelanggan/edit/:id" element={<KisahPelangganForm />} />
                <Route path="permintaan-demo" element={<PermintaanPelanggan />} />
              </Route>
            </Route>
          </Routes>
        </ScrollToTop>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;