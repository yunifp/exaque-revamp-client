import React from "react";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import FaqAccordion2027 from "../../../components/v2027/FaqAccordion2027";
import { HOME_FAQS } from "../../../data/v2027/pagesData";

export default function InformasiFaq() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Pertanyaan yang Sering Diajukan (FAQ) | Exaque"
        description="Informasi awal sebelum memilih solusi sistem antrean, Customer Journey Management, produk, dan model pengelolaan Exaque."
        url="https://exaque.com/informasi/faq"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Informasi"
        pageName="Pertanyaan yang sering diajukan"
        title="Pertanyaan yang sering diajukan"
        lead="Informasi awal sebelum memilih solusi, produk, dan model pengelolaan."
      />

      <FaqAccordion2027
        id="faq"
        lead="Informasi awal untuk membantu Anda memilih solusi."
        linkTo="/sistem-manajemen-antrian"
        linkLabel="Panduan sistem antrean"
        items={HOME_FAQS}
      />

      <ContactBanner2027
        title="Masih ada pertanyaan?"
        description="Diskusikan kebutuhan bersama tim Exaque."
      />
    </div>
  );
}
