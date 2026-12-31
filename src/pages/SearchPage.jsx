import React, { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import SEOMeta from "../components/common/SEOMeta";
import Pagination from "../components/common/Pagination";
import useApi from "../hooks/UseApi";
import { routes } from "../routes";

const MOVED_TO_CASE_STUDY_SLUGS = new Set([
  "tiga-tahun-seluruh-gerai-nol-insiden-mobile-ticket-di-jaringan-layanan-nasional",
]);

const stripHtml = (html) => {
  if (!html) return "";
  return String(html)
    .replace(/<[^>]*>?/gm, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  try {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
};

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q") || "";
  const [inputVal, setInputVal] = useState(query);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { request } = useApi();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    setInputVal(query);
  }, [query]);

  useEffect(() => {
    const performSearch = async () => {
      const trimmed = query.trim();
      if (!trimmed) {
        setResults([]);
        return;
      }

      setLoading(true);
      const lowerQuery = trimmed.toLowerCase();

      try {
        // 1. Cari di halaman statis (routes.jsx)
        const staticResults = routes
          .filter((r) => r.meta)
          .filter((r) => {
            const { title = "", description = "", keywords = "" } = r.meta;
            return (
              title.toLowerCase().includes(lowerQuery) ||
              description.toLowerCase().includes(lowerQuery) ||
              keywords.toLowerCase().includes(lowerQuery)
            );
          })
          .map((r) => ({
            id: `static-${r.path}`,
            typeLabel: "Halaman",
            title: r.meta.title,
            description: r.meta.description,
            link: r.path,
          }));

        // 2. Cari di artikel Blog CMS (termasuk judul, konten, excerpt, NAMA PENULIS/AUTHOR, kategori & slug)
        const apiRes = await request("/articles");
        const apiData = apiRes.data?.data || [];

        const dynamicResults = apiData
          .filter((item) => {
            if ((item.status || "").toLowerCase() !== "published") return false;
            if (MOVED_TO_CASE_STUDY_SLUGS.has(item.slug)) return false;

            const authorText = [
              item.author_override,
              item.author_name,
              item.author?.name,
              item.author?.full_name,
              item.user?.name,
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();

            const categoryText = (item.categories || [])
              .map((c) => c?.name || "")
              .join(" ")
              .toLowerCase();

            const titleMatch = (item.title || "").toLowerCase().includes(lowerQuery);
            const excerptMatch = stripHtml(item.excerpt || "")
              .toLowerCase()
              .includes(lowerQuery);
            const contentMatch = stripHtml(item.content || "")
              .toLowerCase()
              .includes(lowerQuery);
            const authorMatch = authorText.includes(lowerQuery);
            const categoryMatch = categoryText.includes(lowerQuery);
            const slugMatch = (item.slug || "").toLowerCase().includes(lowerQuery);

            return (
              titleMatch ||
              excerptMatch ||
              contentMatch ||
              authorMatch ||
              categoryMatch ||
              slugMatch
            );
          })
          .sort(
            (a, b) =>
              new Date(b.published_at || b.createdAt) -
              new Date(a.published_at || a.createdAt)
          )
          .map((item) => {
            const authorName =
              item.author_override ||
              item.author_name ||
              item.author?.name ||
              "Tim Exaque";
            const summary = stripHtml(item.excerpt || item.content || "");
            return {
              id: `dynamic-${item.id}`,
              typeLabel: item.categories?.[0]?.name || "Blog",
              title: item.title,
              author: authorName,
              date: formatDate(item.published_at || item.createdAt),
              description:
                summary.length > 210 ? `${summary.slice(0, 210).trim()}…` : summary,
              link: `/blog/${item.slug}`,
            };
          });

        setResults([...dynamicResults, ...staticResults]);
        setCurrentPage(1);
      } catch (err) {
        console.error("Search Error:", err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
    window.scrollTo(0, 0);
  }, [query, request]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      navigate(`/pencarian?q=${encodeURIComponent(inputVal.trim())}`);
    }
  };

  const totalPages = Math.ceil(results.length / itemsPerPage);
  const currentItems = results.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (p) => {
    setCurrentPage(p);
    document
      .getElementById("search-results-list")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const hasResults = results.length > 0;

  return (
    <div className="bg-white min-h-screen font-jakarta text-ink">
      <SEOMeta
        title={query ? `Pencarian: ${query} | Exaque` : "Pencarian | Exaque"}
        description="Cari halaman, produk, solusi, artikel blog, atau penulis di website Exaque."
        url="https://exaque.com/pencarian"
        exactTitle={true}
      />

      {/* Hero Pencarian */}
      <section className="bg-soft-2027 border-b border-line-2027 py-12 md:py-16">
        <div className="max-w-[920px] mx-auto px-5 md:px-6">
          <nav className="text-[13px] text-ink-secondary mb-5 flex items-center gap-1.5">
            <Link to="/" className="hover:text-maroon transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span className="text-ink font-semibold">Pencarian</span>
          </nav>

          <h1 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.15] text-ink mb-3">
            {query ? (
              <>
                Hasil pencarian untuk{" "}
                <span className="text-maroon">“{query}”</span>
              </>
            ) : (
              "Cari di website Exaque"
            )}
          </h1>

          <p className="text-[15.5px] text-ink-secondary mb-6">
            {loading
              ? "Sedang mencari halaman dan artikel…"
              : query
                ? hasResults
                  ? `Ditemukan ${results.length} hasil yang relevan.`
                  : "Tidak ada hasil yang cocok. Coba kata kunci, topik, atau nama penulis lain."
                : "Masukkan kata kunci produk, solusi, artikel, atau nama penulis."}
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2.5 max-w-[620px]"
          >
            <input
              type="search"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Cari produk, solusi, artikel, atau nama penulis…"
              className="flex-1 h-12 px-4 rounded-[8px] border border-[#d7cdd1] bg-white text-[14.5px] text-ink focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon"
            />
            <button
              type="submit"
              className="h-12 px-6 rounded-[8px] bg-maroon hover:bg-wine text-white text-[14.5px] font-bold transition-colors cursor-pointer shrink-0"
            >
              Cari
            </button>
          </form>
        </div>
      </section>

      {/* Daftar Hasil */}
      <div
        id="search-results-list"
        className="max-w-[920px] mx-auto px-5 md:px-6 py-12 md:py-16"
      >
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-maroon" />
            <p className="mt-3 text-[14.5px] text-ink-secondary">
              Mencari data...
            </p>
          </div>
        ) : hasResults ? (
          <>
            <div className="divide-y divide-line-2027 border-y border-line-2027">
              {currentItems.map((item) => (
                <article key={item.id} className="py-6 group">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-rose-2027 text-maroon font-bold uppercase tracking-[0.06em]">
                      {item.typeLabel}
                    </span>
                    {item.author && (
                      <span className="text-ink-secondary font-medium">
                        {item.author}
                        {item.date ? ` · ${item.date}` : ""}
                      </span>
                    )}
                  </div>
                  <Link to={item.link} className="block">
                    <h2 className="text-[19px] md:text-[21px] font-bold text-ink mb-2 group-hover:text-maroon transition-colors">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65] line-clamp-3">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {results.length > itemsPerPage && (
              <div className="mt-12">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        ) : (
          query && (
            <div className="p-8 rounded-xl border border-line-2027 bg-soft-2027 text-center">
              <p className="text-[15.5px] text-ink-secondary mb-5">
                Belum menemukan hasil untuk <strong>“{query}”</strong>.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-colors"
              >
                Kembali ke Beranda
              </Link>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SearchPage;
