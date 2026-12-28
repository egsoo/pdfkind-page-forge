import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { searchCopiedPages } from "../lib/search-pages";

export const Route = createFileRoute("/search")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Search PDFkind pages" },
      { name: "description", content: "Search the PDFkind pages copied into this project." },
      { property: "og:title", content: "Search PDFkind pages" },
      { property: "og:description", content: "Search the PDFkind pages copied into this project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const results = searchCopiedPages(q);

  return (
    <main className="min-h-screen bg-[#fbf9f8] text-[#19171c]">
      <header className="sticky top-0 z-20 border-b border-[#e7e2e4] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link to="/" aria-label="PDFkind home" className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d62839] text-sm font-black text-white">PDF</span>
            <span><span className="text-[#d62839]">PDF</span>kind</span>
          </Link>
          <Link to="/pdf-tools" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#625f69] transition hover:bg-[#f5f2f3] hover:text-[#19171c]">
            All PDF tools
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:pt-14">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#625f69] hover:text-[#d62839]">
          <span aria-hidden="true">←</span> Home
        </Link>
        <div className="mt-8 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#d62839]">PDFkind</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Search pages and tools</h1>
          <p className="mt-3 text-base leading-relaxed text-[#625f69]">
            Search the five PDFkind pages currently copied into this project.
          </p>
        </div>

        <form action="/search" method="get" role="search" className="mt-7 flex flex-col gap-3 rounded-2xl border border-[#e7e2e4] bg-white p-3 shadow-sm sm:flex-row sm:items-center">
          <label htmlFor="page-search" className="sr-only">Search copied pages</label>
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-[#f7f5f5] px-4">
            <svg className="shrink-0 text-[#77737d]" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.34-4.34" />
            </svg>
            <input
              id="page-search"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Try Edit PDF or delete text"
              className="h-12 min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-[#8b8790]"
            />
          </div>
          <button type="submit" className="h-12 shrink-0 rounded-xl bg-[#d62839] px-6 font-bold text-white transition hover:bg-[#b91f30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d62839]">
            Search
          </button>
        </form>

        <section className="mt-9" aria-live="polite" aria-label="Search results">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-bold">{q.trim() ? "Results" : "Copied pages"}</h2>
            <p className="text-sm text-[#77737d]">{results.length} {results.length === 1 ? "page" : "pages"}</p>
          </div>

          {results.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {results.map((page) => (
                <li key={page.href}>
                  <Link to={page.href} className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-[#e7e2e4] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#edb9bf] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d62839]">
                    <span className="min-w-0">
                      <span className="block font-bold text-[#19171c] group-hover:text-[#b91f30]">{page.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#625f69]">{page.description}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-lg text-[#9b969f] transition group-hover:translate-x-1 group-hover:text-[#d62839]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d8d2d6] bg-white px-6 py-10 text-center">
              <h3 className="font-bold">No matching pages</h3>
              <p className="mt-2 text-sm text-[#625f69]">Try another word, such as “PDF” or “text”.</p>
              <Link to="/search" search={{ q: undefined }} className="mt-4 inline-flex rounded-lg px-3 py-2 text-sm font-semibold text-[#d62839] hover:bg-[#fbf0f1]">
                Clear search
              </Link>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}