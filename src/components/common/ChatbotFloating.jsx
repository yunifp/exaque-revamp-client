import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { FaTimes, FaPaperPlane, FaSync } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import agentImg from "../../assets/agent2.png";
import coraAvatar from "../../assets/cora-avatar.png";

const ChatbotFloating = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatPhase, setChatPhase] = useState("WELCOME");
  const [leadData, setLeadData] = useState({
    nama: "",
    email_kantor: "",
    perusahaan: "",
    sektor: "",
    niat: "",
    halaman_dilihat: typeof window !== "undefined" ? window.location.pathname : "",
    pertanyaan_komersial: false
  });
  
  const location = useLocation();
  const pathname = location.pathname;
  const isManagedServicePage =
    pathname === "/exaque-managed-service" ||
    pathname === "/exaque-managed-branch-performance";

  // CORA floating button always visible on all pages including homepage
  const isVisible = true;
  const [isCompact, setIsCompact] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      // Bersihkan key lama dari localStorage agar tidak terkunci permanen
      window.localStorage.removeItem("cora_compact_mode");
      return window.sessionStorage.getItem("cora_compact_mode") === "1";
    } catch {
      return false;
    }
  });

  const handleSetCompact = (val) => {
    setIsCompact(val);
    try {
      if (val) {
        window.sessionStorage.setItem("cora_compact_mode", "1");
      } else {
        window.sessionStorage.removeItem("cora_compact_mode");
      }
    } catch {
      // ignore storage errors
    }
  };

  const getInitialMessages = () => [
    {
      role: "model",
      text: isManagedServicePage
        ? "Halo! Saya CORA, AI Assistant Exaque. Ingin tahu lebih lanjut tentang Exaque Managed Service atau jadwalkan assessment cabang?"
        : "Halo! Saya CORA, AI Assistant Exaque. Mau mulai dari mana?",
      options: isManagedServicePage
        ? ["Tentang Managed Service", "Jadwalkan Assessment Cabang", "Sistem antrian AntrePintar®", "Sistem antrian Exaque Enterprise"]
        : ["Sistem antrian AntrePintar®", "Sistem antrian Exaque Enterprise", "Studi kasus operator telekomunikasi"]
    },
  ];

  const [messages, setMessages] = useState(getInitialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleResetChat = () => {
    setChatPhase("WELCOME");
    setLeadData({
      nama: "",
      email_kantor: "",
      perusahaan: "",
      sektor: "",
      niat: "",
      halaman_dilihat: typeof window !== "undefined" ? window.location.pathname : "",
      pertanyaan_komersial: false
    });
    setMessages(getInitialMessages());
    setInput("");
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, chatPhase]);

  const handleOptionClick = (option) => {
    const newMessages = [...messages, { role: "user", text: option }];
    setMessages(newMessages);

    if (chatPhase === "WELCOME") {
      setLeadData(prev => ({ ...prev, niat: option }));
      if (option === "Studi kasus sektor saya") {
        setChatPhase("DISCOVERY");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "Agar saya tunjukkan contoh paling relevan — sektor Anda apa?",
            options: ["Perbankan", "Multifinance", "Telekomunikasi", "Lainnya"]
          }]);
        }, 500);
      } else if (option === "Jadwalkan demo") {
        setChatPhase("CAPTURE");
        setTimeout(() => {
           setMessages(prev => [...prev, {
              role: "model",
              text: "Untuk menjadwalkan demo, saya akan teruskan ke tim Exaque. Boleh minta data Anda?",
              isForm: true
           }]);
        }, 500);
      } else if (option === "Lihat solusi kami") {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "Exaque menyediakan tiga pilar solusi dan dua pilihan produk utama untuk kebutuhan pelayanan cabang Anda:\n\n• **Manajemen Antrean** (*Connected*): Mengatur pengambilan nomor, informasi giliran, pelayanan di konter, hingga laporan operasional berkala.\n• **Manajemen Perjalanan Pelanggan** (*Measured*): Menghubungkan tahapan sebelum, saat, dan setelah pelayanan serta pengukuran *Branch Performance*.\n• **Managed Service** (*Managed*): Pengelolaan *hosting*, aplikasi, pemantauan sistem, dan dukungan teknis sesuai SLA.\n\n**Pilihan Produk:**\n• **AntrePintar®** — Sistem antrean praktis (1–10 konter), tersedia *Managed Service* maupun *stand-alone*.\n• **Exaque Enterprise** — Manajemen perjalanan pelanggan & kinerja jaringan cabang berbasis **Orchestra** (*Managed Service*).\n\nSolusi atau produk mana yang ingin Anda ketahui lebih lanjut?",
            options: ["AntrePintar®", "Exaque Enterprise", "Exaque Managed Service", "Jadwalkan demo"]
          }]);
        }, 500);
      } else if (option === "Sistem antrian AntrePintar®" || option === "AntrePintar®") {
        setLeadData(prev => ({ ...prev, niat: "Sistem antrian AntrePintar®" }));
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "**AntrePintar®** adalah sistem manajemen antrean praktis untuk 1–10 konter (paket Kecil 1–4, Medium 5–7, Besar 8–10 konter).\n\n• Mendukung tiket virtual (QR) maupun tiket kertas dengan perangkat fleksibel.\n• Dilengkapi **Exaque Hub** agar operasional cabang tetap berjalan lokal hingga 24 jam saat internet terputus.\n• Tiga laporan operasional standar (format `.xlsx`) dikirim berkala melalui email.\n• Tersedia dalam skema **Managed Service** (direkomendasikan) maupun **stand-alone (beli putus)**.\n\nIngin menjadwalkan sesi demo AntrePintar® bersama tim Exaque?",
            options: ["Jadwalkan demo", "Sistem antrian Exaque Enterprise", "Studi kasus operator telekomunikasi"]
          }]);
        }, 500);
      } else if (option === "Sistem antrian Exaque Enterprise" || option === "Exaque Enterprise") {
        setLeadData(prev => ({ ...prev, niat: "Sistem antrian Exaque Enterprise" }));
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "**Exaque Enterprise** dirancang untuk jaringan cabang yang lebih kompleks, menghubungkan seluruh perjalanan pelanggan:\n\n• **Sebelum kunjungan**: Manajemen janji temu, perencanaan sumber daya, dan pesan otomatis.\n• **Saat kunjungan**: Tiket ponsel, pendaftaran mandiri, *media display*, panggilan suara, dan pengelolaan konter.\n• **Setelah kunjungan & Analitik**: Survei umpan balik pelanggan dan dasbor **Branch Performance** antarcabang.\n• Tersedia melalui skema **Managed Service**.\n\nIngin melihat demonstrasi Exaque Enterprise bersama tim kami?",
            options: ["Jadwalkan demo", "Sistem antrian AntrePintar®", "Studi kasus operator telekomunikasi"]
          }]);
        }, 500);
      } else if (option === "Studi kasus operator telekomunikasi") {
        setLeadData(prev => ({ ...prev, niat: "Studi kasus operator telekomunikasi", sektor: "Telekomunikasi" }));
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "**Studi Kasus Operator Telekomunikasi — Indosat Ooredoo Hutchison**\n\nExaque menerapkan **Mobile Ticket** yang terintegrasi dengan **Orchestra** di seluruh jaringan gerai nasional Indosat melalui layanan **Managed Service**.\n\n• Pelanggan mengambil nomor antrean via ponsel, memantau sisa giliran secara langsung, dan dilayani di konter sesuai urutan.\n• Menjaga keandalan operasional di ratusan gerai nasional selama lebih dari 3 tahun tanpa insiden pada sistem tiket ponsel.\n• Pemantauan harian dan dukungan teknis penuh oleh tim Exaque sesuai SLA.\n\nAnda juga dapat membaca detail lengkapnya di halaman **Studi Kasus** kami, atau langsung jadwalkan sesi demo bersama tim Exaque.",
            options: ["Jadwalkan demo", "Sistem antrian AntrePintar®", "Sistem antrian Exaque Enterprise"]
          }]);
        }, 500);
      } else if (option === "Exaque Managed Service" || option === "Tentang Managed Service") {
        setLeadData(prev => ({ ...prev, niat: "Exaque Managed Service" }));
        setIsLoading(true);
        setTimeout(() => {
          setIsLoading(false);
          setMessages(prev => [...prev, {
            role: "model",
            text: "Dengan **Exaque Managed Service**, sistem antrean Anda dikelola Exaque sehingga tim cabang dapat fokus melayani pelanggan:\n\n• **Hosting**: Penyediaan dan pengelolaan server oleh Exaque beserta pencadangan data sesuai kesepakatan.\n• **Pengelolaan Aplikasi**: Pemeliharaan, pemantauan kondisi sistem, dan pembaruan aplikasi.\n• **Dukungan Teknis**: Pemantauan harian (Senin–Jumat 08:00–19:00 WIB, Sabtu & Minggu 10:00–22:00 WIB) dan penanganan gangguan sesuai SLA.\n\nMau kami bantu jadwalkan sesi demo atau diskusi kebutuhan cabang Anda?",
            isForm: true
          }]);
          setChatPhase("CAPTURE");
        }, 600);
      } else if (option === "Jadwalkan Assessment Cabang") {
        setLeadData(prev => ({ ...prev, niat: "Assessment Cabang Managed Service" }));
        setChatPhase("CAPTURE");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "Untuk menjadwalkan **Assessment Cabang** Exaque Managed Service, silakan lengkapi kontak kantor Anda di bawah ini agar tim spesialis kami dapat segera menghubungi Anda.",
            isForm: true
          }]);
        }, 500);
      } else if (option === "Lihat solusi lainnya") {
        setChatPhase("WELCOME");
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: "model",
            text: "Exaque menyediakan dua pilihan produk utama: **AntrePintar®** (sistem antrean hybrid praktis mulai dari satu cabang) dan **Exaque Enterprise** (berbasis **Orchestra** untuk manajemen perjalanan pelanggan & kinerja jaringan cabang). Mau mulai dari mana?",
            options: ["Lihat solusi kami", "Studi kasus sektor saya", "Jadwalkan demo"]
          }]);
        }, 500);
      }
    } else if (chatPhase === "DISCOVERY") {
      setLeadData(prev => ({ ...prev, sektor: option }));
      setIsLoading(true);
      setTimeout(() => {
         setIsLoading(false);
         let caseStudy = "";
         if(option === "Perbankan") caseStudy = "Standard Chartered berhasil meningkatkan efisiensi cabang dengan solusi antrean cerdas kami.";
         else if(option === "Multifinance") caseStudy = "BCA Finance mengelola antrean pelanggan lebih baik dan mempercepat layanan sejak 2009.";
         else if(option === "Telekomunikasi") caseStudy = "Indosat mengoptimalkan customer journey di ratusan gerai mereka di seluruh Indonesia.";
         else caseStudy = "Kami memiliki berbagai studi kasus implementasi di berbagai industri.";
         
         setMessages(prev => [...prev, {
            role: "model",
            text: `Sebentar, saya carikan contoh yang paling sesuai...\n\n**${option}**: ${caseStudy}\n\nMau saya kirim studi kasus lengkap + opsi jadwal demo ke email kantor Anda?`,
            isForm: true
         }]);
         setChatPhase("CAPTURE");
      }, 1000);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || "/api/v1";
      await axios.post(`${apiBase}/lead`, { 
        ...leadData, 
        timestamp: new Date().toISOString() 
      });
      
      setChatPhase("COMPLETED");
      setMessages(prev => [...prev, {
         role: "model",
         text: "Terima kasih! Tim Exaque akan menghubungi Anda segera. Ada lagi yang bisa saya bantu?"
      }]);
    } catch (error) {
       console.error("Lead submission error:", error);
       setMessages(prev => [...prev, {
         role: "model",
         text: "Maaf, ada kendala sesaat. Boleh ulangi, atau saya hubungkan ke tim kami secara manual?"
       }]);
    } finally {
       setIsLoading(false);
    }
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { role: "user", text: userMessage }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages
        .filter(msg => !msg.isForm && !msg.options)
        .map((msg) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        }));

      const apiBase = import.meta.env.VITE_API_BASE_URL || "/api/v1";
      const response = await axios.post(`${apiBase}/chat`, {
        history,
        message: userMessage,
      });

      if(response.data.isHandoff) {
         setChatPhase("HANDOFF");
         setLeadData(prev => ({ ...prev, pertanyaan_komersial: true, niat: "Pertanyaan Komersial (Handoff dari text)" }));
         setMessages(prev => [...prev, {
           role: "model",
           text: "Untuk penawaran spesifik, saya hubungkan Anda dengan tim Exaque. Boleh minta kontaknya?",
           isForm: true
         }]);
      } else {
         setMessages((prev) => [
           ...prev,
           { role: "model", text: response.data.reply },
         ]);
      }
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "model", text: "Maaf, ada kendala sesaat. Coba lagi nanti atau jadwalkan demo." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && isVisible && (
        isCompact ? (
          /* Mode Ringkas: Floating Pill Button Kecil "Tanya CORA" + Tombol Kembalikan Ilustrasi */
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSetCompact(false)}
              aria-label="Tampilkan ilustrasi CORA"
              title="Tampilkan ilustrasi CORA"
              className="w-8 h-8 rounded-full bg-white/95 hover:bg-rose-50 text-maroon border border-line-2027 shadow-md flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={toggleChat}
              aria-label="Tanya CORA"
              className="inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-maroon hover:bg-wine text-white font-jakarta font-bold text-[13.5px] shadow-[0_8px_24px_rgba(169,2,58,0.28)] border border-white/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-white overflow-hidden shrink-0 border border-white/50">
                <img
                  src={coraAvatar}
                  alt="CORA"
                  className="w-full h-full object-cover"
                />
              </span>
              <span className="whitespace-nowrap">Tanya CORA</span>
            </button>
          </div>
        ) : (
          /* Mode Ilustrasi (Diperkecil + Tombol Tutup Ilustrasi) */
          <div className="fixed bottom-0 right-2 z-50 flex flex-col items-end">
            <div className="relative flex items-center gap-1 mb-0.5 mr-2">
              <button
                type="button"
                onClick={toggleChat}
                className="bg-white text-accent font-jakarta font-bold text-xs px-3 py-1.5 rounded-2xl rounded-br-none shadow-[0_4px_14px_rgba(0,0,0,0.14)] border border-gray-100 whitespace-nowrap hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Tanya CORA 👋
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSetCompact(true);
                }}
                aria-label="Sembunyikan ilustrasi CORA"
                title="Sembunyikan ilustrasi (tampilkan tombol kecil)"
                className="w-6 h-6 rounded-full bg-white/95 hover:bg-rose-50 text-gray-500 hover:text-maroon border border-gray-200 shadow-sm flex items-center justify-center text-[12px] font-bold leading-none transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
            <button
              type="button"
              onClick={toggleChat}
              className="w-28 h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 flex justify-center items-end hover:scale-105 transition-all duration-300 origin-bottom-right cursor-pointer"
              aria-label="Tanya CORA"
            >
              <img
                src={agentImg}
                alt="CORA Assistant"
                className="w-full h-full object-contain object-bottom drop-shadow-xl"
              />
            </button>
          </div>
        )
      )}

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[600px] max-h-[85vh] bg-white rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-accent p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-white/40 shadow-sm shrink-0">
                <img src={coraAvatar} alt="CORA" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">CORA</h3>
                <p className="text-xs text-white/80 flex items-center gap-1">
                  Customer Orchestration & Response Assistant
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={handleResetChat} className="text-white hover:text-gray-200" title="Mulai Ulang Percakapan">
                <FaSync className="w-4 h-4 mt-0.5" />
              </button>
              <button onClick={toggleChat} className="text-white hover:text-gray-200" title="Tutup">
                <FaTimes className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-subtle-light flex flex-col gap-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-end gap-2`}
              >
                {msg.role !== "user" && (
                  <div className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img src={coraAvatar} alt="CORA" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm ${msg.role === "user"
                        ? "bg-accent text-white rounded-br-none whitespace-pre-wrap"
                        : "bg-white text-gray-800 border border-gray-200 shadow-sm rounded-bl-none chatbot-markdown"
                      }`}
                  >
                    {msg.role === "user" ? (
                      msg.text
                    ) : (
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    )}
                    
                    {/* Form Kualifikasi Lead */}
                    {msg.isForm && (chatPhase === "CAPTURE" || chatPhase === "HANDOFF") && index === messages.map((m, i) => m.isForm ? i : -1).filter(i => i !== -1).pop() && (
                      <form onSubmit={handleLeadSubmit} className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3">
                        <input
                          type="text"
                          placeholder="Nama Lengkap"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                          value={leadData.nama}
                          onChange={(e) => setLeadData({ ...leadData, nama: e.target.value })}
                          disabled={isLoading}
                        />
                        <input
                          type="email"
                          placeholder="Email Kantor"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                          value={leadData.email_kantor}
                          onChange={(e) => setLeadData({ ...leadData, email_kantor: e.target.value })}
                          disabled={isLoading}
                        />
                        <input
                          type="text"
                          placeholder="Nama Perusahaan"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                          value={leadData.perusahaan}
                          onChange={(e) => setLeadData({ ...leadData, perusahaan: e.target.value })}
                          disabled={isLoading}
                        />
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full bg-accent text-white py-2 rounded-md font-medium text-sm hover:bg-accent-hover transition disabled:opacity-70 mt-1"
                        >
                          {isLoading ? "Mengirim..." : "Kirim & Jadwalkan"}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Quick Replies (Chips) */}
                  {msg.options && index === messages.length - 1 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {msg.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionClick(opt)}
                          disabled={isLoading}
                          className="px-3 py-1.5 bg-white text-accent border border-accent rounded-full text-xs hover:bg-accent-light transition"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && !messages[messages.length - 1]?.isForm && (
              <div className="flex justify-start items-end gap-2">
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img src={coraAvatar} alt="CORA" className="w-full h-full object-cover" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm rounded-bl-none flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area (Sekunder) */}
          <div className="p-3 bg-white border-t border-gray-200">
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pertanyaan bebas di sini..."
                className="flex-1 px-4 py-2 border border-gray-200 bg-gray-50 rounded-full text-sm focus:outline-none focus:border-accent focus:bg-white transition"
                disabled={isLoading || chatPhase === "CAPTURE" || chatPhase === "HANDOFF"}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading || chatPhase === "CAPTURE" || chatPhase === "HANDOFF"}
                className="w-10 h-10 rounded-full bg-accent text-white flex justify-center items-center hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FaPaperPlane className="w-4 h-4 ml-[-2px]" />
              </button>
            </form>
            <div className="text-center mt-2 text-[10px] text-txt-subtle">
              CORA - Exaque AI Assistant · exaque.com
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotFloating;
