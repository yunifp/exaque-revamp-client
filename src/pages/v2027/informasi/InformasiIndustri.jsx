import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import { HOME_SECTORS } from "../../../data/v2027/pagesData";

export default function InformasiIndustri() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Industri — Solusi Layanan Berbagai Sektor | Exaque"
        description="Pahami kebutuhan pelayanan di berbagai sektor seperti perbankan, BPD & BPR, multifinance, asuransi, dan telekomunikasi bersama Exaque."
        url="https://exaque.com/informasi/industri"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Informasi"
        pageName="Industri"
        title="Industri"
        lead="Pahami kebutuhan pelayanan di berbagai sektor dan bagaimana solusi Exaque dapat disesuaikan."
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10 lg:mb-12">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.045em] leading-[1.14] text-ink">
              Beragam industri, satu fokus: layanan yang lebih baik.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Solusi yang menyesuaikan karakteristik dan kebutuhan setiap
              jaringan cabang.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_SECTORS.map((sector) => (
              <StaggerItem
                key={sector.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-[-0.025em] text-ink mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {sector.desc}
                  </p>
                </div>
                {sector.to && (
                  <Link
                    to={sector.to}
                    className="group mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                  >
                    <span>{sector.cta}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                )}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <ContactBanner2027
        title="Temukan solusi untuk institusi Anda."
        description="Diskusikan karakteristik kebutuhan layanan."
      />
    </div>
  );
}
