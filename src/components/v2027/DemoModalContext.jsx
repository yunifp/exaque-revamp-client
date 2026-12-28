import React, { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useApi from "../../hooks/UseApi";

const DemoModalContext = createContext({
  openDemoModal: () => {},
  closeDemoModal: () => {},
});

export function useDemoModal() {
  return useContext(DemoModalContext);
}

const PRODUCT_OPTIONS = [
  "Belum menentukan",
  "AntrePintar®",
  "Exaque Enterprise",
  "Manajemen Antrean",
  "Manajemen Perjalanan Pelanggan",
  "Managed Service",
];

export function DemoModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    perusahaan: "",
    email: "",
    phone_number: "",
    minat: "Belum menentukan",
    format: "Tatap muka",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const { request, loading } = useApi();

  const openDemoModal = (defaultProduct = "Belum menentukan") => {
    setFormData((prev) => ({
      ...prev,
      minat: defaultProduct || "Belum menentukan",
    }));
    setStatus({ type: "", message: "" });
    setIsOpen(true);
  };

  const closeDemoModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeDemoModal();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const parts = formData.nama.trim().split(/\s+/);
    const first_name = parts[0] || formData.nama.trim();
    const last_name = parts.slice(1).join(" ") || "-";

    try {
      const payload = {
        first_name,
        last_name,
        email: formData.email.trim(),
        phone_number: formData.phone_number.trim() || "-",
        company: formData.perusahaan.trim(),
        job_title: "-",
        service_needed: `Permintaan Demo (${formData.minat})`,
        message: `Permintaan Demo via Website Exaque 2027.\nProduk/Solusi: ${formData.minat}\nPreferensi Demo: ${formData.format}`,
      };

      await request("/inquiries", "POST", payload);
      setStatus({
        type: "success",
        message:
          "Terima kasih! Permintaan demo Anda telah terkirim. Tim Exaque akan segera menghubungi Anda.",
      });
      setFormData({
        nama: "",
        perusahaan: "",
        email: "",
        phone_number: "",
        minat: "Belum menentukan",
        format: "Tatap muka",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err?.message ||
          "Gagal mengirim permintaan demo. Silakan coba lagi atau hubungi info@exaque.com.",
      });
    }
  };

  return (
    <DemoModalContext.Provider value={{ openDemoModal, closeDemoModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDemoModal}
            className="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-[2px] flex items-center justify-center p-4 font-jakarta"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[500px] max-h-[92vh] overflow-y-auto bg-white rounded-[10px] shadow-[0_24px_60px_rgba(33,31,35,0.28)] border border-line-2027 p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2
                    id="demo-modal-title"
                    className="text-[24px] font-extrabold tracking-[-0.03em] text-ink leading-tight"
                  >
                    Minta Demo
                  </h2>
                  <p className="mt-1 text-[14px] text-ink-secondary">
                    Lihat langsung cara kerja solusi Exaque.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeDemoModal}
                  aria-label="Tutup"
                  className="w-9 h-9 rounded-full border border-line-2027 text-ink-secondary hover:text-ink hover:bg-soft-2027 grid place-items-center text-[20px] leading-none cursor-pointer transition-colors"
                >
                  ×
                </button>
              </div>

              {status.message && (
                <div
                  className={`mb-4 p-3.5 rounded-[6px] text-[13.5px] leading-relaxed ${
                    status.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                      : "bg-rose-50 border border-rose-200 text-maroon"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <label className="block">
                  <span className="block text-[13px] font-semibold text-ink mb-1">
                    Nama *
                  </span>
                  <input
                    name="nama"
                    required
                    autoComplete="name"
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder="Nama lengkap Anda"
                    className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                  />
                </label>

                <label className="block">
                  <span className="block text-[13px] font-semibold text-ink mb-1">
                    Perusahaan *
                  </span>
                  <input
                    name="perusahaan"
                    required
                    autoComplete="organization"
                    value={formData.perusahaan}
                    onChange={handleChange}
                    placeholder="Nama perusahaan / institusi"
                    className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="block">
                    <span className="block text-[13px] font-semibold text-ink mb-1">
                      Email perusahaan *
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nama@perusahaan.co.id"
                      className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[13px] font-semibold text-ink mb-1">
                      Nomor WhatsApp / Telepon
                    </span>
                    <input
                      name="phone_number"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone_number}
                      onChange={handleChange}
                      placeholder="08xxxxxxxxxx"
                      className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="block">
                    <span className="block text-[13px] font-semibold text-ink mb-1">
                      Produk / solusi
                    </span>
                    <select
                      name="minat"
                      value={formData.minat}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 bg-white text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="block text-[13px] font-semibold text-ink mb-1">
                      Preferensi demo
                    </span>
                    <select
                      name="format"
                      value={formData.format}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-[5px] border border-line-2027 bg-white text-[14px] text-ink focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15"
                    >
                      <option value="Tatap muka">Tatap muka</option>
                      <option value="Online">Online</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[4px] bg-maroon hover:bg-wine disabled:opacity-60 text-white text-[14px] font-bold cursor-pointer transition-colors"
                >
                  <span>
                    {loading ? "Mengirim..." : "Kirim permintaan demo →"}
                  </span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DemoModalContext.Provider>
  );
}
