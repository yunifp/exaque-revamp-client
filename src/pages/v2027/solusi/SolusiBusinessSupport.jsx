import React from "react";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  BridgeBanner2027,
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";

export default function SolusiBusinessSupport() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Business Support — Dukungan Pemanfaatan Data Layanan | Exaque"
        description="Manfaatkan informasi layanan untuk membantu tim mengidentifikasi kebutuhan perbaikan dan mengevaluasi kinerja operasional cabang."
        url="https://exaque.com/solusi/business-support"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Solusi"
        pageName="Business Support"
        label="Dukungan pemanfaatan data"
        title="Business Support"
        lead="Manfaatkan informasi layanan untuk membantu tim mengidentifikasi kebutuhan perbaikan dan mengevaluasi kinerja operasional cabang."
        primaryAction={{ label: "Diskusikan kebutuhan", to: "/kontak" }}
        secondaryAction={{
          label: "Branch Intelligence",
          to: "/solusi/branch-intelligence",
        }}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Dari informasi menjadi prioritas perbaikan.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Contoh cakupan yang dapat didiskusikan bersama tim Exaque, bukan
              komitmen paket layanan.
            </p>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Tinjau indikator",
                desc: "Bahas informasi yang relevan dengan standar dan tujuan institusi.",
              },
              {
                title: "Identifikasi peluang",
                desc: "Tinjau kondisi layanan yang memerlukan evaluasi lebih lanjut.",
              },
              {
                title: "Prioritaskan tindak lanjut",
                desc: "Diskusikan kebutuhan pengukuran serta pendekatan perbaikan.",
              },
            ].map((item) => (
              <StaggerItem
                key={item.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {item.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 pb-16">
        <BridgeBanner2027
          title="Kebutuhan pengelolaan sistem"
          description="Managed Services dan Business Support dapat dibahas sesuai lingkup kerja sama."
          to="/solusi/managed-services"
          linkLabel="Managed Services"
        />
      </div>

      <ContactBanner2027
        title="Diskusikan kebutuhan pendampingan."
        description="Lingkup dan model Business Support perlu disepakati sesuai kebutuhan institusi."
      />
    </div>
  );
}
