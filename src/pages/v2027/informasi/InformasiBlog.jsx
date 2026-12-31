import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import useApi from "../../../hooks/UseApi";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
} from "../../../components/v2027/Motion2027";
import blogHeroImg from "../../../assets/v2027/v23-hero-blog.jpg";

// Artikel yang kontennya sudah dipindah ke landing page Studi Kasus (tetap utuh di CMS untuk production)
const MOVED_TO_CASE_STUDY_SLUGS = new Set([
  "tiga-tahun-seluruh-gerai-nol-insiden-mobile-ticket-di-jaringan-layanan-nasional",
]);

const stripHtml = (html = "") =>
  String(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();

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

const getImageUrl = (path) => {
  if (!path) return blogHeroImg;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const baseUrl = import.meta.env.VITE_API_BASE || "";
  return `${baseUrl}${path}`;
};

export default function InformasiBlog() {
  const { openDemoModal } = useDemoModal();
  const { request, loading, error } = useApi();
  const location = useLocation();

  const initialAuthorName = location.state?.authorName || "";
  const initialCategory = location.state?.category || "all";

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeAuthor, setActiveAuthor] = useState(initialAuthorName);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (location.state?.category) {
      setActiveCategory(location.state.category);
      setActiveAuthor("");
    }
    if (location.state?.authorName) {
      setActiveAuthor(location.state.authorName);
      setActiveCategory("all");
    }
  }, [location.state]);

  useEffect(() => {
    let mounted = true;
    const fetchBlogData = async () => {
      try {
        const [articlesRes, categoriesRes] = await Promise.all([
          request("/articles"),
          request("/article-categories"),
        ]);
        if (!mounted) return;

        const articlesData = articlesRes?.data?.data || [];
        const publishedPosts = articlesData
          .filter(
            (p) =>
              (p.status || "").toLowerCase() === "published" &&
              !MOVED_TO_CASE_STUDY_SLUGS.has(p.slug)
          )
          .sort(
            (a, b) =>
              new Date(b.published_at || b.createdAt) -
              new Date(a.published_at || a.createdAt)
          );

        setPosts(publishedPosts);

        const rawCategories =
          categoriesRes?.data?.data || categoriesRes?.data || [];
        const usedCatNames = new Set();
        publishedPosts.forEach((p) => {
          (p.categories || []).forEach((c) => {
            if (c?.name) usedCatNames.add(c.name);
          });
        });

        const filteredCats = rawCategories
          .map((c) => c?.name)
          .filter((name) => name && usedCatNames.has(name));
        setCategories(filteredCats);
      } catch (err) {
        console.error("Gagal memuat artikel blog:", err);
      }
    };
    fetchBlogData();
    return () => {
      mounted = false;
    };
  }, [request]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const postAuthor =
        post.author_override ||
        post.author_name ||
        post.author?.name ||
        "Tim Exaque";
      const postCats = (post.categories || []).map((c) => c?.name);

      if (activeAuthor && postAuthor !== activeAuthor) return false;
      if (activeCategory !== "all" && !postCats.includes(activeCategory)) {
        return false;
      }
      if (q) {
        const haystack = `${post.title || ""} ${post.excerpt || ""} ${stripHtml(
          post.content || ""
        )} ${postAuthor} ${postCats.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [posts, activeCategory, activeAuthor, searchQuery]);

  const handleReset = () => {
    setActiveCategory("all");
    setActiveAuthor("");
    setSearchQuery("");
  };

  const pageLead = activeAuthor
    ? `Kumpulan artikel, wawasan, dan praktik terbaik yang ditulis langsung oleh ${activeAuthor}.`
    : "Baca artikel seputar sistem manajemen antrean, tren industri, dan kabar terbaru dari Exaque.";

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title={activeAuthor ? `Artikel oleh ${activeAuthor} | Exaque` : "Blog | Exaque"}
        description={pageLead}
        url="https://exaque.com/informasi/blog"
        exactTitle={true}
      />

      {/* 1. HERO PROPORSIONAL (4:3, object-position center 44%) */}
      <section className="bg-soft-2027 border-b border-line-2027 py-12 md:py-16">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <HeroReveal>
            <nav className="text-[13px] text-ink-secondary mb-6 flex flex-wrap items-center gap-1.5">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-ink font-semibold">Blog</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.06] text-ink mb-4">
                  {activeAuthor ? (
                    <>
                      Artikel oleh{" "}
                      <span className="text-maroon">{activeAuthor}</span>
                    </>
                  ) : (
                    <>
                      Blog <span className="text-maroon">Exaque.</span>
                    </>
                  )}
                </h1>
                <p className="text-[16px] md:text-[17.5px] text-ink-secondary leading-[1.68] max-w-[520px] mb-7">
                  {pageLead}
                </p>
                <a
                  href="#artikel"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] text-[14.5px] font-bold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                >
                  Jelajahi artikel <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.18)] aspect-[4/3]">
                  <img
                    src={blogHeroImg}
                    alt="Suasana membaca Blog Exaque di laptop"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_44%] block"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. DAFTAR ARTIKEL (LAYOUT V19 + LIVE CMS API) */}
      <section id="artikel" className="py-14 md:py-20 bg-white scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          {/* Header + Search */}
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_minmax(260px,360px)] items-end gap-6 mb-7">
              <div>
                <h2 className="text-[28px] md:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.14] text-ink">
                  Artikel terbaru.
                </h2>
                <p className="mt-2 text-[16px] text-ink-secondary">
                  Perspektif dan panduan dari tim Exaque.
                </p>
              </div>

              <div>
                <label
                  htmlFor="blog-search"
                  className="block text-[13px] font-bold text-ink mb-1.5"
                >
                  Cari artikel
                </label>
                <div className="relative">
                  <input
                    id="blog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari berdasarkan judul atau topik…"
                    autoComplete="off"
                    className="w-full min-h-[46px] px-3.5 pr-10 py-2.5 rounded-[6px] border border-[#d7cdd1] bg-white text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-maroon/30 focus:border-maroon"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[20px] leading-none text-ink-secondary hover:text-maroon cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line-2027">
            <div
              role="group"
              aria-label="Filter berdasarkan kategori"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={activeCategory === "all" && !activeAuthor}
                onClick={() => {
                  setActiveCategory("all");
                  setActiveAuthor("");
                }}
                className={`px-4 py-2 rounded-[5px] text-[13.5px] font-bold border transition-colors cursor-pointer ${
                  activeCategory === "all" && !activeAuthor
                    ? "bg-maroon text-white border-maroon"
                    : "bg-white text-ink-secondary border-[#ded5d9] hover:border-maroon hover:text-maroon"
                }`}
              >
                Semua artikel
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCategory === cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveAuthor("");
                  }}
                  className={`px-4 py-2 rounded-[5px] text-[13.5px] font-bold border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-maroon text-white border-maroon"
                      : "bg-white text-ink-secondary border-[#ded5d9] hover:border-maroon hover:text-maroon"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {activeAuthor && (
              <button
                type="button"
                onClick={() => setActiveAuthor("")}
                className="text-[13px] font-semibold text-maroon hover:underline cursor-pointer"
              >
                Penulis: {activeAuthor} ×
              </button>
            )}
          </div>

          {/* Count */}
          <div role="status" className="text-[13px] text-ink-secondary my-4">
            {loading
              ? "Memuat artikel..."
              : `${filteredPosts.length} artikel`}
          </div>

          {/* Grid / States */}
          {error ? (
            <div className="p-8 rounded-xl border border-line-2027 bg-soft-2027 text-center text-maroon">
              Gagal memuat artikel: {error}
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="rounded-[9px] border border-line-2027 bg-white overflow-hidden animate-pulse"
                >
                  <div className="aspect-video bg-soft-2027" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 w-24 bg-soft-2027 rounded" />
                    <div className="h-5 w-full bg-soft-2027 rounded" />
                    <div className="h-4 w-4/5 bg-soft-2027 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="p-10 rounded-[9px] border border-line-2027 bg-soft-2027 text-center">
              <h3 className="text-[19px] font-bold text-ink mb-2">
                Tidak ada artikel yang sesuai.
              </h3>
              <p className="text-[14.5px] text-ink-secondary mb-5">
                Coba kata kunci atau topik lain.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[7px] text-[14px] font-bold bg-white text-maroon border border-[#cbbfc3] hover:border-maroon cursor-pointer"
              >
                Tampilkan semua artikel
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredPosts.map((post) => {
                const author =
                  post.author_override ||
                  post.author_name ||
                  post.author?.name ||
                  "Tim Exaque";
                const topic = post.categories?.[0]?.name || "Blog";
                const dateLabel = formatDate(
                  post.published_at || post.createdAt
                );
                const summary = stripHtml(post.excerpt || post.content || "");
                const shortSummary =
                  summary.length > 140
                    ? `${summary.slice(0, 140).trim()}…`
                    : summary;

                return (
                  <article
                    key={post.id || post.slug}
                    className="group flex flex-col min-w-0 rounded-[9px] border border-line-2027 bg-white overflow-hidden shadow-[0_4px_16px_rgba(55,22,32,0.03)] hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(55,22,32,0.07)] transition-all duration-200"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      aria-label={post.title}
                      className="block aspect-video overflow-hidden bg-soft-2027 shrink-0"
                    >
                      <img
                        src={getImageUrl(post.featured_image_url)}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="p-6 flex-1 flex flex-col items-start">
                      <div className="text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-maroon mb-2.5">
                        {topic}
                      </div>

                      <h3 className="text-[19px] font-bold leading-[1.32] tracking-[-0.02em] text-ink mb-2.5">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="hover:text-maroon transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <div className="text-[12px] text-[#706970] flex items-center gap-1.5 flex-wrap mb-3">
                        <span>{author}</span>
                        {dateLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <time dateTime={post.published_at || post.createdAt}>
                              {dateLabel}
                            </time>
                          </>
                        )}
                      </div>

                      {shortSummary && (
                        <p className="text-[14.5px] text-ink-secondary leading-[1.6] mb-5 line-clamp-3">
                          {shortSummary}
                        </p>
                      )}

                      <Link
                        to={`/blog/${post.slug}`}
                        className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                      >
                        Baca artikel <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Mari diskusikan kebutuhan layanan Anda.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali solusi Exaque dan cara penerapannya di lingkungan
              operasional Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
