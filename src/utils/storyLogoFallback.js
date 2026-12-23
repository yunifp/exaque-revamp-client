import allianzLogo from "../assets/allianz-logo.png";
import standardCharteredLogo from "../assets/Bank-Standard-Chartered-Dianisa-logo.png";
import bankOfChinaLogo from "../assets/Bank_of_China_logo.png";
import ikeaLogo from "../assets/Ikea_logo.png";
import unileverLogo from "../assets/unilever-logo.png";
import indosatLogo from "../assets/indosat_ooredoo_logo.png";
import exaqueLogo from "../assets/logo-red.webp";

const SLUG_LOGO_MAP = {
  "allianz-indonesia": allianzLogo,
  "standard-chartered-bank-indonesia": standardCharteredLogo,
  "bank-of-china-kcp-mangga-dua": bankOfChinaLogo,
  "ikea-sentul-city": ikeaLogo,
  "unilever-indonesia": unileverLogo,
  "indosat-ooredoo": indosatLogo,
};

export function getStoryFallbackLogo(slug = "", title = "") {
  const key = (slug || "").toLowerCase();
  if (SLUG_LOGO_MAP[key]) return SLUG_LOGO_MAP[key];

  const t = (title || "").toLowerCase();
  if (t.includes("allianz")) return allianzLogo;
  if (t.includes("standard chartered")) return standardCharteredLogo;
  if (t.includes("bank of china")) return bankOfChinaLogo;
  if (t.includes("ikea")) return ikeaLogo;
  if (t.includes("unilever")) return unileverLogo;
  if (t.includes("indosat")) return indosatLogo;

  return exaqueLogo;
}
