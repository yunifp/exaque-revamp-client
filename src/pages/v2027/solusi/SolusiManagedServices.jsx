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

export default function SolusiManagedServices() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Managed Services — Solusi Managed | Exaque"
        description="Percayakan pengelolaan infrastruktur dan dukungan sistem kepada Exaque sesuai cakupan kerja sama, sehingga institusi dapat fokus pada kualitas pelayanan."
        url="https://exaque.com/solusi/managed-services"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Solusi"
        pageName="Managed Services"
        label="Managed"
        title="Managed Services"
        lead="Percayakan pengelolaan infrastruktur dan dukungan sistem kepada Exaque sesuai cakupan kerja sama, sehingga institusi dapat fokus pada kualitas pelayanan."
        primaryAction={{ label: "Diskusikan model pengelolaan", to: "/kontak" }}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Dukungan untuk kesinambungan sistem.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Lingkup layanan disepakati berdasarkan kebutuhan, infrastruktur,
              dan kontrak.
            </p>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Pengelolaan infrastruktur",
                desc: "Evaluasi konfigurasi dan perangkat yang relevan dengan kebutuhan cabang.",
              },
              {
                title: "Dukungan operasional",
                desc: "Pengelolaan dan penanganan kendala sistem sesuai lingkup kerja sama.",
              },
              {
                title: "Pemeliharaan & SLA",
                desc: "Tetapkan cakupan pemeliharaan serta komitmen respons sesuai kontrak.",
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

      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink max-w-[720px] mb-8">
              Pengelolaan sistem dan pemanfaatan data.
            </h2>
          </Reveal>
          <BridgeBanner2027
            title="Business Support"
            description="Dukungan untuk membantu tim mengevaluasi informasi layanan dan menentukan prioritas perbaikan, sesuai lingkup yang disepakati."
            to="/solusi/business-support"
            linkLabel="Pelajari Business Support"
          />
        </div>
      </section>

      <ContactBanner2027
        title="Pilih model pengelolaan yang sesuai."
        description="Bahas kebutuhan dukungan sistem dan operasional sebelum menentukan skema kerja sama."
      />
    </div>
  );
}
