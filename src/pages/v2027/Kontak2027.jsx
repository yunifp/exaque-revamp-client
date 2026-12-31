import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SEOMeta from "../../components/common/SEOMeta";
import { ConceptHero2027 } from "../../components/v2027/PageBlocks2027";
import { StaggerGrid, StaggerItem } from "../../components/v2027/Motion2027";
import ContactFormCTA from "../../components/common/ContactFormCTA";

export default function Kontak2027() {
  const location = useLocation();
  const initialTab = location.pathname === "/demo" ? "demo" : "sales";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Kontak & Konsultasi | Exaque"
        description="Ceritakan kebutuhan sistem antrean, pengelolaan perjalanan pelanggan, atau operasional cabang Anda bersama tim Exaque."
        url="https://exaque.com/kontak"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Kontak"
        pageName="Diskusikan kebutuhan institusi Anda"
        title="Diskusikan kebutuhan institusi Anda"
        lead="Ceritakan kebutuhan sistem antrean, pengelolaan perjalanan pelanggan, atau operasional cabang Anda."
      />

      {/* Info Ringkas Perusahaan */}
      <section className="pt-12 pb-4 bg-white">
        <StaggerGrid className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <StaggerItem className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 hover:border-maroon/35 hover:bg-white hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200">
            <h2 className="text-[19px] font-extrabold text-ink mb-2">
              PT Exaque Mandiri Makmur
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-secondary">
              Bintaro Business Centre, Jl. RC Veteran No.1i, Bintaro
              Pesanggrahan, Jakarta Selatan 12330
            </p>
            <p className="mt-2">
              <a
                href="mailto:info@exaque.com"
                className="text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                info@exaque.com
              </a>
            </p>
          </StaggerItem>

          <StaggerItem className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 hover:border-maroon/35 hover:bg-white hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200">
            <h2 className="text-[19px] font-extrabold text-ink mb-2">
              Konsultasi &amp; permintaan demo
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-secondary">
              Isi formulir di bawah ini untuk menjadwalkan diskusi kebutuhan
              cabang, permintaan demo produk, atau penawaran{" "}
              <em>Managed Service</em>.
            </p>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* Live Form Connected to Backend API + Email Notifications */}
      <ContactFormCTA initialTab={initialTab} />
    </div>
  );
}
