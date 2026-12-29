import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Free PDF Tools Online: Edit, Convert, Merge, Sign | PDFkind" },
      { name: "description", content: "Edit, sign, merge, split, compress, convert, rotate, unlock and protect PDFs in a few clicks. Free, with no signup or watermark." },
      { property: "og:title", content: "Free PDF Tools Online: Edit, Convert, Merge, Sign | PDFkind" },
      { property: "og:description", content: "Edit, sign, merge, split, compress, convert, rotate, unlock and protect PDFs in a few clicks. Free, with no signup or watermark." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "ui_69be0a8a-module__oEeVjG__variable uiitalic_72f20f36-module__SAVABa__variable heading_500d0636-module__c7SBSW__variable \x68-full \x61ntialiased", "dir": "ltr", "lang": "en" }, body: { "className": "\x66lex \x6din-h-full \x66lex-col \x66ont-sans", "data-site-import-popup-incomplete": "document-menu-limit" } } },
  component: Index,
});

const importedLanguageOptions = [
    { label: "English", name: "", href: "/", current: true },
    { label: "Français", name: "French", href: "/fr", current: false },
    { label: "Español", name: "Spanish", href: "/es", current: false },
    { label: "Português", name: "Brazilian Portuguese", href: "/pt", current: false },
    { label: "Deutsch", name: "German", href: "/de", current: false },
    { label: "Italiano", name: "Italian", href: "/it", current: false },
    { label: "日本語", name: "Japanese", href: "/ja", current: false },
    { label: "العربية", name: "Arabic", href: "/ar", current: false },
    { label: "Bahasa Indonesia", name: "Indonesian", href: "/id", current: false },
    { label: "Türkçe", name: "Turkish", href: "/tr", current: false },
    { label: "Nederlands", name: "Dutch", href: "/nl", current: false },
    { label: "Tiếng Việt", name: "Vietnamese", href: "/vi", current: false },
    { label: "한국어", name: "Korean", href: "/ko", current: false },
    { label: "Polski", name: "Polish", href: "/pl", current: false },
    { label: "עברית", name: "Hebrew", href: "/he", current: false },
    { label: "Svenska", name: "Swedish", href: "/sv", current: false },
  ];

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div hidden />
      <ImportedHeader />
      <div className="flex-1">
        <main>
          <ImportedSectionFreePDFToolsOnline />
          <div className="mx-auto max-w-7xl px-4">
            <ImportedSectionMostUsed />
            <ImportedSectionGetItDone />
            <ImportedSectionEveryPDFToolIn />
          </div>
          <ImportedSectionFreeShouldnTStop />
          <div className="mx-auto max-w-7xl px-4">
            <ImportedSectionGuidesAndHowTos />
            <ImportedSectionPutPDFkindOnYour />
            <ImportedSectionFrequentlyAskedQuestions />
          </div>
        </main>
      </div>
      <ImportedFooter />
      <dialog className={"m-auto w-[min(92vw,28rem)] rounded-3xl \x62order \x62order-line bg-white p-0 text-ink \x73hadow-2xl \x73hadow-ink/\x320 \x62ackdrop:\x62g-ink/\x340"} aria-labelledby="limit-title" />
      <dialog className={"m-auto w-[min(92vw,28rem)] rounded-3xl \x62order \x62order-line bg-white p-0 text-ink \x73hadow-2xl \x73hadow-ink/\x320 \x62ackdrop:\x62g-ink/\x340"} aria-label="Sign in" />
      <dialog className={"m-auto w-[min(92vw,26rem)] rounded-3xl \x62order \x62order-line bg-white p-0 text-ink \x73hadow-2xl \x73hadow-ink/\x320 \x62ackdrop:\x62g-ink/\x340"} aria-labelledby="welcome-title" />
      <ins style={{ display: "none" }}>
        <div className={"[width:0px] [&]:visible"} style={{ borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", height: "0px", margin: "0px", padding: "0px", position: "relative", backgroundColor: "transparent", display: "inline-block" } as CSSProperties} id="aswift_0_host" />
      </ins>
    </>
  );
}

function ImportedHeader() {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeToolCategory, setActiveToolCategory] = useState("Edit & sign");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const toolsButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const languageButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileEditSignLinks = [
    { label: "Edit PDF", href: "/edit-pdf" },
    { label: "Delete text from PDF", href: "/delete-text-from-pdf" },
    { label: "Replace text in PDF", href: "/replace-text-in-pdf" },
    { label: "Change font in PDF", href: "/change-font-in-pdf" },
    { label: "PDF Viewer", href: "/pdf-viewer" },
    { label: "Read PDF Aloud", href: "/read-pdf-aloud" },
    { label: "Sign PDF", href: "/sign-pdf" },
    { label: "Signature Generator", href: "/signature-generator" },
    { label: "Remove Signature Background", href: "/remove-signature-background" },
    { label: "Fill PDF form", href: "/fill-pdf-form" },
    { label: "Create fillable PDF", href: "/create-fillable-pdf" },
    { label: "Add text to PDF", href: "/add-text-to-pdf" },
    { label: "Add image to PDF", href: "/add-image-to-pdf" },
    { label: "Highlight PDF", href: "/highlight-pdf" },
    { label: "Redact PDF", href: "/redact-pdf" },
    { label: "Whiteout PDF", href: "/whiteout-pdf" },
    { label: "Add watermark", href: "/add-watermark" },
    { label: "Remove watermark", href: "/remove-watermark-pdf" },
    { label: "Remove annotations", href: "/remove-annotations-pdf" },
    { label: "Add page numbers", href: "/add-page-numbers" },
    { label: "Create PDF", href: "/create-pdf" },
    { label: "Stamp PDF", href: "/add-stamp-to-pdf" },
    { label: "Stamp & Seal Maker", href: "/stamp-maker" },
    { label: "Comment on PDF", href: "/comment-on-pdf" },
    { label: "Strikethrough & underline", href: "/strikethrough-pdf" },
    { label: "Add link to PDF", href: "/add-link-to-pdf" },
    { label: "Header & footer", href: "/add-header-footer-pdf" },
  ];


  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        window.location.assign("/search");
        return;
      }
      if (event.key !== "Escape") return;
      if (toolsOpen) toolsButtonRef.current?.focus();
      else if (mobileMenuOpen) mobileMenuButtonRef.current?.focus();
      else if (languageOpen) languageButtonRef.current?.focus();
      setToolsOpen(false);
      setMobileMenuOpen(false);
      setLanguageOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toolsOpen, mobileMenuOpen, languageOpen]);

  const categoryButtonClass = (category: string) =>
    `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-sm font-semibold ${
      activeToolCategory === category ? "bg-white text-ink shadow-sm" : "text-ink/70 hover:text-ink"
    }`;

  return (

    <header className={"sticky top-0 z-40 \x62order-b \x62order-line \x62g-white/\x390 \x62ackdrop-blur"}>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 xl:gap-5">
        <a aria-label="Home" href="/">
          <span className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="var(--color-brand, #d62839)" />
              <path d="M7 3.5h12.5L25 9v19.5H7z" fill="#ffffff" />
              <path d="M19.5 3.5V9H25z" fill="#f4bfc6" />
              <path d="M8.34 15.8L10.47 13.67 13.82 13.67 15.96 15.8 8.34 18.86z" fill="#f27888" />
              <path d="M8.34 18.86L15.96 15.8 15.96 26.48z" fill="#e94b5c" />
              <path d="M23.58 15.8L21.45 13.67 18.09 13.67 15.96 15.8 23.58 18.86z" fill="#d62839" />
              <path d="M23.58 18.86L15.96 15.8 15.96 26.48z" fill="#a8172b" />
            </svg>
            <span className="inline-block whitespace-nowrap font-display leading-none tracking-[-0.03em] text-ink text-[20px]">
              <span className={"\x61lign-[\x30.\x312em] text-[0.72em] font-bold tracking-[0.02em] text-brand"}>PDF</span>
              <span className="font-extrabold">k<span className="relative inline-block"><span className="inline-block leading-none [clip-path:inset(0.46em_0_0_0)]">i</span><svg className={"absolute -top-[0.04em] left-1/2 h-[0.42em] w-[0.42em] \x2dtranslate-x-1/\x32"} viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="heart-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#000" stopOpacity="0.08" /></linearGradient></defs><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="#f27888" /><path d="M3.5 15.5L16 10.5 16 28z" fill="#e94b5c" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="#d62839" /><path d="M28.5 15.5L16 10.5 16 28z" fill="#a8172b" /><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="url(#heart-light)" /><path d="M3.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="url(#heart-light)" /><path d="M28.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /></svg></span>nd</span>
            </span>
          </span>
        </a>
        <nav className={"hidden items-center gap-0.5 \x6cg:\x66lex"} aria-label="Tools">
          <div className="relative">
            <button className={"flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-canvas hover:text-ink \x74ext-ink/\x375"} type="button" ref={toolsButtonRef} onClick={() => {
              setToolsOpen((open) => !open);
              setMobileMenuOpen(false);
              setLanguageOpen(false);
            }} aria-expanded={toolsOpen} aria-haspopup="true" aria-controls="tools-menu">Tools{" "}<svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
            <div id="tools-menu" className={`absolute start-0 top-full z-50 pt-2 ${toolsOpen ? "block" : "hidden"}`} role="region" aria-label="Tool categories">
              <div className={"flex w-[46rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl \x62order \x62order-line bg-white \x73hadow-xl \x73hadow-ink/\x35"}>
                <div className={"flex w-52 shrink-0 flex-col gap-0.5 \x62order-e \x62order-line \x62g-canvas/\x360 p-2"}>
                  <button className={categoryButtonClass("Edit & sign")} type="button" onClick={() => setActiveToolCategory("Edit & sign")} aria-pressed={activeToolCategory === "Edit & sign"}>Edit &amp; sign<span className="text-xs font-medium text-muted">27</span></button>
                  <button className={categoryButtonClass("Organize")} type="button" onClick={() => setActiveToolCategory("Organize")} aria-pressed={activeToolCategory === "Organize"}>Organize<span className="text-xs font-medium text-muted">18</span></button>
                  <button className={categoryButtonClass("Optimize")} type="button" onClick={() => setActiveToolCategory("Optimize")} aria-pressed={activeToolCategory === "Optimize"}>Optimize<span className="text-xs font-medium text-muted">9</span></button>
                  <button className={categoryButtonClass("Convert")} type="button" onClick={() => setActiveToolCategory("Convert")} aria-pressed={activeToolCategory === "Convert"}>Convert<span className="text-xs font-medium text-muted">56</span></button>
                  <button className={categoryButtonClass("Security")} type="button" onClick={() => setActiveToolCategory("Security")} aria-pressed={activeToolCategory === "Security"}>Security<span className="text-xs font-medium text-muted">3</span></button>
                  <button className={categoryButtonClass("Image tools")} type="button" onClick={() => setActiveToolCategory("Image tools")} aria-pressed={activeToolCategory === "Image tools"}>Image tools<span className="text-xs font-medium text-muted">7</span></button>
                  <a className="mt-auto flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:text-brand-deep" href="/pdf-tools">See all 120 PDF tools{" "}<svg className={"lucide-arrow-right shrink-0 \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Edit & sign"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/edit-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
                      </svg>
                    </span>
                    <span className="truncate">Edit PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/delete-text-from-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
                        <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
                        <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
                        <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
                        <path d="M9 6v12" />
                      </svg>
                    </span>
                    <span className="truncate">Delete text from PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/replace-text-in-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">Replace text in PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/change-font-in-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
                        <path d="M22 9v7" />
                        <path d="M3.304 13h6.392" />
                        <circle cx="18.5" cy="12.5" r="3.5" />
                      </svg>
                    </span>
                    <span className="truncate">Change font in PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-viewer">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v16" />
                        <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                      </svg>
                    </span>
                    <span className="truncate">PDF Viewer</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/read-pdf-aloud">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 10v3" />
                        <path d="M6 6v11" />
                        <path d="M10 3v18" />
                        <path d="M14 8v7" />
                        <path d="M18 5v13" />
                        <path d="M22 10v3" />
                      </svg>
                    </span>
                    <span className="truncate">Read PDF Aloud</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/sign-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
                        <path d="M3 21h18" />
                      </svg>
                    </span>
                    <span className="truncate">Sign PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/signature-generator">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13 21h8" />
                        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                      </svg>
                    </span>
                    <span className="truncate">Signature Generator</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/remove-signature-background">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
                        <path d="m14 7 3 3" />
                        <path d="M5 6v4" />
                        <path d="M19 14v4" />
                        <path d="M10 2v2" />
                        <path d="M7 8H3" />
                        <path d="M21 16h-4" />
                        <path d="M11 3H9" />
                      </svg>
                    </span>
                    <span className="truncate">Remove Signature Background</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/fill-pdf-form">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10 9H8" />
                        <path d="M16 13H8" />
                        <path d="M16 17H8" />
                      </svg>
                    </span>
                    <span className="truncate">Fill PDF form</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/create-fillable-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="12" x="2" y="6" rx="2" />
                        <path d="M12 12h.01" />
                        <path d="M17 12h.01" />
                        <path d="M7 12h.01" />
                      </svg>
                    </span>
                    <span className="truncate">Create fillable PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-text-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 4v16" />
                        <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
                        <path d="M9 20h6" />
                      </svg>
                    </span>
                    <span className="truncate">Add text to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-image-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 5h6" />
                        <path d="M19 2v6" />
                        <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
                        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        <circle cx="9" cy="9" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">Add image to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/highlight-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 11-6 6v3h9l3-3" />
                        <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
                      </svg>
                    </span>
                    <span className="truncate">Highlight PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/redact-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 3a2 2 0 0 0-2 2" />
                        <path d="M19 3a2 2 0 0 1 2 2" />
                        <path d="M21 19a2 2 0 0 1-2 2" />
                        <path d="M5 21a2 2 0 0 1-2-2" />
                        <path d="M9 3h1" />
                        <path d="M9 21h1" />
                        <path d="M14 3h1" />
                        <path d="M14 21h1" />
                        <path d="M3 9v1" />
                        <path d="M21 9v1" />
                        <path d="M3 14v1" />
                        <path d="M21 14v1" />
                      </svg>
                    </span>
                    <span className="truncate">Redact PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/whiteout-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
                        <path d="m5.082 11.09 8.828 8.828" />
                      </svg>
                    </span>
                    <span className="truncate">Whiteout PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-watermark">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
                        <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
                        <path d="M5 22h14" />
                      </svg>
                    </span>
                    <span className="truncate">Add watermark</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/remove-watermark-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586" />
                        <path d="m2 2 20 20" />
                        <path d="M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208" />
                      </svg>
                    </span>
                    <span className="truncate">Remove watermark</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/remove-annotations-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                        <path d="m14.5 8.5-5 5" />
                        <path d="m9.5 8.5 5 5" />
                      </svg>
                    </span>
                    <span className="truncate">Remove annotations</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-page-numbers">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="4" x2="20" y1="9" y2="9" />
                        <line x1="4" x2="20" y1="15" y2="15" />
                        <line x1="10" x2="8" y1="3" y2="21" />
                        <line x1="16" x2="14" y1="3" y2="21" />
                      </svg>
                    </span>
                    <span className="truncate">Add page numbers</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/create-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M14 19h6" />
                        <path d="M17 16v6" />
                      </svg>
                    </span>
                    <span className="truncate">Create PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-stamp-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                        <path d="m16 9-5.5 5.5L8 12" />
                      </svg>
                    </span>
                    <span className="truncate">Stamp PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/stamp-maker">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
                        <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
                        <path d="M5 22h14" />
                      </svg>
                    </span>
                    <span className="truncate">Stamp &amp; Seal Maker</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/comment-on-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                        <path d="M12 8v6" />
                        <path d="M9 11h6" />
                      </svg>
                    </span>
                    <span className="truncate">Comment on PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/strikethrough-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 4H9a3 3 0 0 0-2.83 4" />
                        <path d="M14 12a4 4 0 0 1 0 8H6" />
                        <line x1="4" x2="20" y1="12" y2="12" />
                      </svg>
                    </span>
                    <span className="truncate">Strikethrough &amp; underline</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-link-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 17H7A5 5 0 0 1 7 7h2" />
                        <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
                        <line x1="8" x2="16" y1="12" y2="12" />
                      </svg>
                    </span>
                    <span className="truncate">Add link to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-header-footer-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M3 9h18" />
                      </svg>
                    </span>
                    <span className="truncate">Header &amp; footer</span>
                  </a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Organize"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/merge-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                        <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                        <path d="m7 15 3 3" />
                        <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">Merge PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/split-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="6" cy="6" r="3" />
                        <path d="M8.12 8.12 12 12" />
                        <path d="M20 4 8.12 15.88" />
                        <circle cx="6" cy="18" r="3" />
                        <path d="M14.8 14.8 20 20" />
                      </svg>
                    </span>
                    <span className="truncate">Split PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/organize-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m3 16 4 4 4-4" />
                        <path d="M7 20V4" />
                        <path d="m21 8-4-4-4 4" />
                        <path d="M17 4v16" />
                      </svg>
                    </span>
                    <span className="truncate">Organize PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-blank-page-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M9 15h6" />
                        <path d="M12 18v-6" />
                      </svg>
                    </span>
                    <span className="truncate">Add blank page</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/insert-pages-into-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M2 15h10" />
                        <path d="m9 18 3-3-3-3" />
                      </svg>
                    </span>
                    <span className="truncate">Insert pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/duplicate-pdf-pages">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                    </span>
                    <span className="truncate">Duplicate pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/rotate-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                        <path d="M21 3v5h-5" />
                      </svg>
                    </span>
                    <span className="truncate">Rotate PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/mirror-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 14v2" />
                        <path d="M12 20v2" />
                        <path d="M12 2v2" />
                        <path d="M12 8v2" />
                        <path d="M20.288 16.703A1 1 0 0022 16V8a1 1 0 00-1.712-.703l-3.99 3.991a1 1 0 00-.001 1.424z" />
                        <path d="M3.712 16.703A1 1 0 012 16V8a1 1 0 011.712-.703l3.99 3.991a1 1 0 01.001 1.424z" />
                      </svg>
                    </span>
                    <span className="truncate">Mirror PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/delete-pdf-pages">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </span>
                    <span className="truncate">Delete PDF pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/extract-pdf-pages">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.226 20.925A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.127" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="m5 11-3 3" />
                        <path d="m5 17-3-3h10" />
                      </svg>
                    </span>
                    <span className="truncate">Extract pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/reverse-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 3 4 7l4 4" />
                        <path d="M4 7h16" />
                        <path d="m16 21 4-4-4-4" />
                        <path d="M20 17H4" />
                      </svg>
                    </span>
                    <span className="truncate">Reverse PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/interleave-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M21 9H3" />
                        <path d="M21 15H3" />
                      </svg>
                    </span>
                    <span className="truncate">Collate scans</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/crop-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 2v14a2 2 0 0 0 2 2h14" />
                        <path d="M18 22V8a2 2 0 0 0-2-2H2" />
                      </svg>
                    </span>
                    <span className="truncate">Crop PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/resize-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                        <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                        <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                        <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                      </svg>
                    </span>
                    <span className="truncate">Resize pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/n-up-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v18" />
                        <path d="M3 12h18" />
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">Pages per sheet</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/poster-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v18" />
                        <path d="M3 12h18" />
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">Print PDF as a poster</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/booklet-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 7a2 2 0 0 0-2 2v11" />
                        <path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21" />
                        <path d="M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10" />
                      </svg>
                    </span>
                    <span className="truncate">Booklet PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/add-margins-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FFF3DB", color: "#92400E" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="22" x2="2" y1="6" y2="6" />
                        <line x1="22" x2="2" y1="18" y2="18" />
                        <line x1="6" x2="6" y1="2" y2="22" />
                        <line x1="18" x2="18" y1="2" y2="22" />
                      </svg>
                    </span>
                    <span className="truncate">Add margins</span>
                  </a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Optimize"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/compress-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m14 10 7-7" />
                        <path d="M20 10h-6V4" />
                        <path d="m3 21 7-7" />
                        <path d="M4 14h6v6" />
                      </svg>
                    </span>
                    <span className="truncate">Compress PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/grayscale-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 18a6 6 0 0 0 0-12v12z" />
                      </svg>
                    </span>
                    <span className="truncate">Grayscale PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/invert-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
                      </svg>
                    </span>
                    <span className="truncate">Invert PDF Colors</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/flatten-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                      </svg>
                    </span>
                    <span className="truncate">Flatten PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/repair-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
                      </svg>
                    </span>
                    <span className="truncate">Repair PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/remove-blank-pages">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="m15 17 5 5" />
                        <path d="m20 17-5 5" />
                      </svg>
                    </span>
                    <span className="truncate">Remove blank pages</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/edit-pdf-metadata">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                        <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                        <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="truncate">Edit metadata</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-word-count">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="7" cy="12" r="3" />
                        <path d="M10 9v6" />
                        <circle cx="17" cy="12" r="3" />
                        <path d="M14 7v8" />
                        <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
                      </svg>
                    </span>
                    <span className="truncate">PDF Word Count</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/compare-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#DFF4F8", color: "#0B5C72" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M9 10h6" />
                        <path d="M12 13V7" />
                        <path d="M9 17h6" />
                      </svg>
                    </span>
                    <span className="truncate">Compare PDFs</span>
                  </a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Convert"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/word-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M12 18v-6" />
                        <path d="m9 15 3 3 3-3" />
                      </svg>
                    </span>
                    <span className="truncate">Word to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/powerpoint-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
                        <path d="M12 17v4" />
                        <path d="M8 21h8" />
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">PowerPoint to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-word">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10 9H8" />
                        <path d="M16 13H8" />
                        <path d="M16 17H8" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to Word</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/arabic-pdf-to-word">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 8 6 6" />
                        <path d="m4 14 6-6 2-3" />
                        <path d="M2 5h12" />
                        <path d="M7 2h1" />
                        <path d="m22 22-5-10-5 10" />
                        <path d="M14 18h6" />
                      </svg>
                    </span>
                    <span className="truncate">Arabic PDF to Word</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/jpg-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
                        <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
                        <circle cx="13" cy="7" r="1" fill="currentColor" />
                        <rect x="8" y="2" width="14" height="14" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">JPG to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-jpg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <circle cx="10" cy="12" r="2" />
                        <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to JPG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/excel-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                        <line x1="3" x2="21" y1="9" y2="9" />
                        <line x1="3" x2="21" y1="15" y2="15" />
                        <line x1="9" x2="9" y1="9" y2="21" />
                        <line x1="15" x2="15" y1="9" y2="21" />
                      </svg>
                    </span>
                    <span className="truncate">Excel to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-excel">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M8 13h2" />
                        <path d="M14 13h2" />
                        <path d="M8 17h2" />
                        <path d="M14 17h2" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to Excel</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/extract-tables-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 15V9" />
                        <path d="M3 15h18" />
                        <path d="M3 9h18" />
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">Extract tables</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/bank-statement-to-excel">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 18v-7" />
                        <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                        <path d="M14 18v-7" />
                        <path d="M18 18v-7" />
                        <path d="M3 22h18" />
                        <path d="M6 18v-7" />
                      </svg>
                    </span>
                    <span className="truncate">Bank statement to Excel</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-pptx">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 3h20" />
                        <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                        <path d="m7 21 5-5 5 5" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to PowerPoint</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/ocr-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <circle cx="11.5" cy="14.5" r="2.5" />
                        <path d="M13.3 16.3 15 18" />
                      </svg>
                    </span>
                    <span className="truncate">OCR PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/image-to-text">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                        <path d="M7 8h8" />
                        <path d="M7 12h10" />
                        <path d="M7 16h6" />
                      </svg>
                    </span>
                    <span className="truncate">Image to Text</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/png-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M2 15h10" />
                        <path d="m9 18 3-3-3-3" />
                      </svg>
                    </span>
                    <span className="truncate">PNG to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-png">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                        <circle cx="10" cy="8" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to PNG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/heic-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                        <path d="M12 18h.01" />
                      </svg>
                    </span>
                    <span className="truncate">HEIC to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/scan-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                        <path d="M7 12h10" />
                      </svg>
                    </span>
                    <span className="truncate">Scan to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/text-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10 9H8" />
                        <path d="M16 13H8" />
                        <path d="M16 17H8" />
                      </svg>
                    </span>
                    <span className="truncate">Text to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-text">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M11 18h2" />
                        <path d="M12 12v6" />
                        <path d="M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to Text</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/html-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="m5 16-3 3 3 3" />
                        <path d="m9 22 3-3-3-3" />
                      </svg>
                    </span>
                    <span className="truncate">HTML to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/extract-images">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
                        <path d="m14 19 3 3v-5.5" />
                        <path d="m17 22 3-3" />
                        <circle cx="9" cy="9" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">Extract images</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/webp-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
                        <path d="m14 19.5 3-3 3 3" />
                        <path d="M17 22v-5.5" />
                        <circle cx="9" cy="9" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">WebP to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/tiff-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1" />
                        <path d="M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" />
                        <path d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
                      </svg>
                    </span>
                    <span className="truncate">TIFF to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-webp">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <circle cx="10" cy="12" r="2" />
                        <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to WebP</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/markdown-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="4" x2="20" y1="9" y2="9" />
                        <line x1="4" x2="20" y1="15" y2="15" />
                        <line x1="10" x2="8" y1="3" y2="21" />
                        <line x1="16" x2="14" y1="3" y2="21" />
                      </svg>
                    </span>
                    <span className="truncate">Markdown to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/epub-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v16" />
                        <path d="M16 13h2" />
                        <path d="M16 9h2" />
                        <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                        <path d="M6 13h2" />
                        <path d="M6 9h2" />
                      </svg>
                    </span>
                    <span className="truncate">EPUB to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-epub">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v16" />
                        <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to EPUB</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-pdfa">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="5" x="2" y="3" rx="1" />
                        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
                        <path d="M10 12h4" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to PDF/A</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/gif-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
                        <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
                        <path d="m6 21 5-5" />
                        <circle cx="9" cy="9" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">GIF to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/bmp-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                        <circle cx="9" cy="9" r="2" />
                        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                      </svg>
                    </span>
                    <span className="truncate">BMP to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/svg-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18" />
                        <path d="M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z" />
                        <path d="m3 3 6.586 6.586" />
                        <circle cx="11" cy="11" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">SVG to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/cbz-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                        <circle cx="10" cy="8" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">CBZ to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/zip-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M8 12v-1" />
                        <path d="M8 18v-2" />
                        <path d="M8 7V6" />
                        <circle cx="8" cy="20" r="2" />
                      </svg>
                    </span>
                    <span className="truncate">ZIP to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-tiff">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
                        <path d="m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to TIFF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-cbz">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 2h10" />
                        <path d="M5 6h14" />
                        <rect width="18" height="12" x="3" y="10" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to CBZ</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-svg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="19" cy="5" r="2" />
                        <circle cx="5" cy="19" r="2" />
                        <path d="M5 17A12 12 0 0 1 17 5" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to SVG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/csv-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 9h18" />
                        <path d="M9 3v18" />
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">CSV to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/json-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
                        <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
                      </svg>
                    </span>
                    <span className="truncate">JSON to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/xml-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                      </svg>
                    </span>
                    <span className="truncate">XML to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-csv">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 3v18" />
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M21 9H3" />
                        <path d="M21 15H3" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to CSV</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-html">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to HTML</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-markdown">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 12h12" />
                        <path d="M6 20V4" />
                        <path d="M18 20V4" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to Markdown</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-json">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
                        <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to JSON</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-xml">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M10 12.5 8 15l2 2.5" />
                        <path d="m14 12.5 2 2.5-2 2.5" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to XML</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/eml-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                      </svg>
                    </span>
                    <span className="truncate">EML to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/msg-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
                        <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
                      </svg>
                    </span>
                    <span className="truncate">MSG to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/mobi-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 13V7" />
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                        <path d="m9 10 3 3 3-3" />
                      </svg>
                    </span>
                    <span className="truncate">MOBI to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-mobi">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 13V7" />
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                        <path d="m9 10 3-3 3 3" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to MOBI</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pdf-to-azw3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="10" height="14" x="3" y="8" rx="2" />
                        <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4" />
                        <path d="M8 18h.01" />
                      </svg>
                    </span>
                    <span className="truncate">PDF to AZW3</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/pages-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
                        <path d="M2 6h4" />
                        <path d="M2 10h4" />
                        <path d="M2 14h4" />
                        <path d="M2 18h4" />
                        <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
                      </svg>
                    </span>
                    <span className="truncate">Pages to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/keynote-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 7 3 5" />
                        <path d="M9 6V3" />
                        <path d="m13 7 2-2" />
                        <circle cx="9" cy="13" r="3" />
                        <path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" />
                        <path d="M16 16h2" />
                      </svg>
                    </span>
                    <span className="truncate">Keynote to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/numbers-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M3 9h18" />
                        <path d="M3 15h18" />
                        <path d="M9 3v18" />
                        <path d="M15 3v18" />
                      </svg>
                    </span>
                    <span className="truncate">Numbers to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/odt-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 2v4" />
                        <path d="M12 2v4" />
                        <path d="M16 2v4" />
                        <rect width="16" height="18" x="4" y="4" rx="2" />
                        <path d="M8 10h6" />
                        <path d="M8 14h8" />
                        <path d="M8 18h5" />
                      </svg>
                    </span>
                    <span className="truncate">ODT to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/rtf-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 5h6" />
                        <path d="M15 12h6" />
                        <path d="M3 19h18" />
                        <path d="m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12" />
                        <path d="M3.92 10h6.16" />
                      </svg>
                    </span>
                    <span className="truncate">RTF to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/xps-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">XPS to PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/djvu-to-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#E2F6EA", color: "#0B6B3B" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="8" height="18" x="3" y="3" rx="1" />
                        <path d="M7 3v18" />
                        <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
                      </svg>
                    </span>
                    <span className="truncate">DjVu to PDF</span>
                  </a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Security"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/protect-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#EFE9FF", color: "#5530C2" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="16" r="1" />
                        <rect x="3" y="10" width="18" height="12" rx="2" />
                        <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                      </svg>
                    </span>
                    <span className="truncate">Protect PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/unlock-pdf">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#EFE9FF", color: "#5530C2" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="16" r="1" />
                        <rect width="18" height="12" x="3" y="10" rx="2" />
                        <path d="M7 10V7a5 5 0 0 1 9.33-2.5" />
                      </svg>
                    </span>
                    <span className="truncate">Unlock PDF</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/remove-pdf-metadata">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#EFE9FF", color: "#5530C2" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                        <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                        <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                        <path d="M2 12a10 10 0 0 1 18-6" />
                        <path d="M2 16h.01" />
                        <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                        <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                        <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                        <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
                      </svg>
                    </span>
                    <span className="truncate">Remove metadata</span>
                  </a>
                </div>
                <div className={"grid max-h-[min(30rem,calc(100dvh-6rem))] flex-1 grid-cols-2 content-start gap-x-1 overflow-y-auto \x6fverscroll-contain p-2"} hidden={activeToolCategory !== "Image tools"}>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/compress-image">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
                        <line x1="16" x2="22" y1="5" y2="5" />
                        <circle cx="9" cy="9" r="2" />
                        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                      </svg>
                    </span>
                    <span className="truncate">Compress Image</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/heic-to-jpg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                        <path d="M12 18h.01" />
                      </svg>
                    </span>
                    <span className="truncate">HEIC to JPG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/png-to-jpg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">PNG to JPG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/webp-to-jpg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">WebP to JPG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/webp-to-png">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">WebP to PNG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/avif-to-jpg">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">AVIF to JPG</span>
                  </a>
                  <a className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover:bg-canvas" href="/jpg-to-png">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: "#FCE8F8", color: "#8E127C" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 4a1 1 0 0 1 1-1" />
                        <path d="M15 10a1 1 0 0 1-1-1" />
                        <path d="M21 4a1 1 0 0 0-1-1" />
                        <path d="M21 9a1 1 0 0 1-1 1" />
                        <path d="m3 7 3 3 3-3" />
                        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                    </span>
                    <span className="truncate">JPG to PNG</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a className={"whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium \x74ext-ink/\x375 hover:bg-canvas hover:text-ink"} href="/pricing">Pricing</a>
          <a className={"whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium \x74ext-ink/\x375 hover:bg-canvas hover:text-ink"} href="/guides">Guides</a>
        </nav>
        <div className="ms-auto flex items-center gap-1">
          <a href="/search" className={"hidden h-9 w-44 items-center whitespace-nowrap 2xl:w-56 gap-2 rounded-xl \x62order \x62order-line bg-canvas px-3 text-sm text-muted transition \x68over:\x62order-ink/\x320 hover:text-ink \x78l:\x66lex"} aria-label="Search tools">
            <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <span className="truncate">Search tools…</span>
            <kbd className={"ms-auto rounded-md \x62order \x62order-line bg-white px-1.5 text-[11px] font-medium"}>⌘K</kbd>
          </a>
          <a href="/search" className={"rounded-lg p-2 text-muted hover:bg-canvas hover:text-ink \x78l:\x68idden"} aria-label="Search tools">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </a>
          <button className={"relative inline-flex items-center gap-2 rounded-lg p-2 \x74ext-ink/\x375 hover:bg-canvas hover:text-ink"} type="button" aria-label="My files" title="My files">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
          <div className="relative">
            <button className="flex items-center gap-1.5 rounded-xl transition p-2 text-muted hover:bg-canvas hover:text-ink" type="button" ref={languageButtonRef} onClick={() => {
                setLanguageOpen((open) => !open);
                setToolsOpen(false);
                setMobileMenuOpen(false);
              }} aria-expanded={languageOpen} aria-haspopup="true" aria-controls="language-menu" aria-label="Language">
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <span className={"hidden text-xs font-semibold uppercase \x6din-[\x3360px]:\x69nline"}>en</span>
            </button>
            <div
              id="language-menu"
              className={`absolute end-0 top-full z-50 mt-2 w-[min(23rem,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-2 shadow-xl max-sm:fixed max-sm:left-4 max-sm:right-4 max-sm:top-16 max-sm:mt-1 max-sm:w-auto ${languageOpen ? "block" : "hidden"}`}
              aria-label="Language options"
            >
              <p className="px-2.5 pb-1.5 pt-1 text-[13px] font-semibold text-muted">Language</p>
              <ul className="grid grid-cols-2 gap-1">
                {importedLanguageOptions.map((language) => (
                  <li key={language.href}>
                    <a
                      href={language.href}
                      aria-current={language.current ? "page" : undefined}
                      className={`flex items-center gap-2 rounded-xl px-2.5 py-2 transition hover:bg-canvas ${language.current ? "bg-brand-tint" : ""}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate text-[15px] leading-tight ${language.current ? "font-semibold text-brand-deep" : "font-medium text-ink"}`}>{language.label}</span>
                        {language.name ? <span className="mt-0.5 block truncate text-[12px] text-muted">{language.name}</span> : null}
                      </span>
                      {language.current ? (
                        <svg className="shrink-0 text-brand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a className={"flex items-center gap-1.5 whitespace-nowrap rounded-lg p-2 text-[15px] font-medium \x74ext-ink/\x375 hover:bg-canvas hover:text-ink xl:px-2.5"} aria-label="Sign in" href="/account">
            <svg className={"\x78l:\x68idden"} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
              <circle cx="12" cy="11" r="4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
            <span className={"hidden \x78l:\x69nline"}>Sign in</span>
          </a>
        </div>
        <a className={"hidden whitespace-nowrap rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white \x73hadow-sm \x73hadow-brand/\x325 hover:bg-brand-deep \x73m:\x62lock"} href="/edit-pdf">Edit a PDF</a>
        <button
          ref={mobileMenuButtonRef}
          className="rounded-lg p-2 hover:bg-canvas lg:hidden"
          type="button"
          onClick={() => {
            setMobileMenuOpen((open) => !open);
            setToolsOpen(false);
            setLanguageOpen(false);
          }}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-tools-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Menu"}
        >
          {mobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-tools-menu"
        className={`${mobileMenuOpen ? "block" : "hidden"} max-h-[calc(100dvh-8rem)] overflow-y-auto border-y border-line bg-white lg:hidden`}
      >
        <nav aria-label="Mobile tools" className="mx-auto max-w-7xl px-4 py-2">
          <p className="mb-1.5 px-0.5 text-sm font-semibold text-brand">Edit &amp; sign</p>
          <ul className="grid grid-cols-2 gap-x-2 gap-y-0.5">
            {mobileEditSignLinks.map((tool) => (
              <li key={tool.href}>
                <a href={tool.href} className="flex min-h-8 items-center gap-1.5 rounded-lg px-1.5 py-1 text-sm hover:bg-canvas">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center text-ink" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 3h7l5 5v13H5V3h9v5h5" />
                      <path d="M8 13h8M8 17h6" />
                    </svg>
                  </span>
                  <span className="min-w-0">{tool.label}</span>
                </a>
              </li>
            ))}
          </ul>
          
        </nav>
      </div>
    </header>
  );
}
function ImportedSectionFreePDFToolsOnline() {
  return (
    <section className={"relative hero-bg \x62order-b \x62order-line/\x360"}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-10 pt-12 sm:pt-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,10fr)_minmax(0,15fr)] lg:gap-8 lg:py-8">
        <div className={"flex flex-col items-center text-center \x6cg:\x69tems-start \x6cg:\x74ext-start"}>
          <h1 className="max-w-[24ch] text-[clamp(2.5rem,4.5vw,4rem)] font-extrabold tracking-[-0.035em] leading-[1.04] [text-wrap:balance]">Free PDF tools online <span className="block"><span className={"\x62g-gradient-to-r \x66rom-[#\x660697a] \x76ia-[#\x6462839] \x74o-[#\x618172b] bg-clip-text text-transparent"}>for everyday use</span>.</span></h1>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-muted [text-wrap:pretty]">Edit, sign, merge, split, compress, convert, rotate, unlock and protect PDFs in a few clicks. Everything runs in your browser: no signup, no watermark, and your files never leave your device.</p>
          <div className={"mt-7 flex flex-wrap items-center justify-center gap-3 \x6cg:\x6austify-start"}>
            <a className={"inline-flex items-center gap-3 rounded-2xl bg-brand px-7 py-3.5 text-[16px] font-semibold text-white \x73hadow-[\x30_14px_28px_-10px_rgb(\x3214_40_57/\x30.\x36)] transition hover:bg-brand-deep"} href="/edit-pdf"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" /></svg>{" "}Edit a PDF{" "}<svg className="lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            <a className={"inline-flex items-center rounded-2xl \x62order \x62order-line bg-white px-7 py-3.5 text-[16px] font-semibold transition hover:bg-canvas"} href="/pdf-tools">Browse all tools</a>
          </div>
          <p className={"mt-3 hidden items-center gap-2 text-[14px] text-muted \x6cg:\x66lex"}><svg className="text-brand" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M12 12v6" /><path d="m15 15-3-3-3 3" /></svg> Drop your PDF to start editing</p>
          <div className={"mt-8 flex flex-wrap items-center justify-center gap-2.5 text-[14px] \x6cg:\x6austify-start"}>
            <span className="font-medium text-muted">Popular:</span>
            <a className={"inline-flex items-center gap-2 rounded-full \x62order \x62order-line bg-white py-2 pe-4 ps-3 text-[14.5px] font-medium text-ink transition \x68over:\x62order-ink/\x320 \x68over:\x73hadow-sm"} href="/merge-pdf"><svg className="shrink-0" style={{ color: "rgb(180, 83, 9)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="m7 15 3 3" /><path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="3" width="7" height="7" rx="1" /></svg>Merge PDF</a>
            <a className={"inline-flex items-center gap-2 rounded-full \x62order \x62order-line bg-white py-2 pe-4 ps-3 text-[14.5px] font-medium text-ink transition \x68over:\x62order-ink/\x320 \x68over:\x73hadow-sm"} href="/compress-pdf"><svg className="shrink-0" style={{ color: "rgb(14, 116, 144)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 10 7-7" /><path d="M20 10h-6V4" /><path d="m3 21 7-7" /><path d="M4 14h6v6" /></svg>Compress PDF</a>
            <a className={"inline-flex items-center gap-2 rounded-full \x62order \x62order-line bg-white py-2 pe-4 ps-3 text-[14.5px] font-medium text-ink transition \x68over:\x62order-ink/\x320 \x68over:\x73hadow-sm"} href="/sign-pdf"><svg className="shrink-0" style={{ color: "rgb(214, 40, 57)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" /><path d="M3 21h18" /></svg>Sign PDF</a>
            <a className={"inline-flex items-center gap-2 rounded-full \x62order \x62order-line bg-white py-2 pe-4 ps-3 text-[14.5px] font-medium text-ink transition \x68over:\x62order-ink/\x320 \x68over:\x73hadow-sm"} href="/jpg-to-pdf"><svg className="shrink-0" style={{ color: "rgb(15, 138, 76)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" /><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" /><circle cx="13" cy="7" r="1" fill="currentColor" /><rect x="8" y="2" width="14" height="14" rx="2" /></svg>JPG to PDF</a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[44rem] lg:-me-6 lg:max-w-none xl:-me-10">
          <div className="relative w-full select-none [container-type:inline-size]" dir="ltr">
            <div className="relative w-full" style={{ aspectRatio: "820 / 480" }}>
              <svg className={"pointer-events-none \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"} style={{ position: "absolute", left: "88.7805cqw", top: "6.58537cqw", width: "6.58537cqw", height: "6.58537cqw" }} aria-hidden="true" viewBox="-24 -24 48 48" width="44" height="44">
                <path d="M0.56 -7.98 L1.19 -16.96 M5.14 -6.13 L13.50 -16.09 M7.76 -1.94 L16.50 -4.11" stroke="#e8495c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
              </svg>
              <svg className="left-[11.7073cqw] w-[2.19512cqw]" style={{ position: "absolute", top: "27.561cqw", height: "2.19512cqw", transform: "rotate(-14deg)" }} aria-hidden="true" viewBox="0 0 32 32">
                <path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="#f27888" />
                <path d="M3.5 15.5L16 10.5 16 28z" fill="#e94b5c" />
                <path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="#d62839" />
                <path d="M28.5 15.5L16 10.5 16 28z" fill="#a8172b" />
              </svg>
              <svg className="left-[20.4878cqw] w-[1.82927cqw]" style={{ position: "absolute", top: "51.7073cqw", height: "1.82927cqw", transform: "rotate(12deg)" }} aria-hidden="true" viewBox="0 0 32 32">
                <path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="#f27888" />
                <path d="M3.5 15.5L16 10.5 16 28z" fill="#e94b5c" />
                <path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="#d62839" />
                <path d="M28.5 15.5L16 10.5 16 28z" fill="#a8172b" />
              </svg>
              <div className="left-[1.21951cqw] w-[11.2195cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "28.7805cqw", height: "13.6585cqw", transform: "rotate(-18deg)", borderRadius: "1.21951cqw", background: "rgb(230, 240, 251)", overflow: "hidden" }}>
                <span className="left-[7.80488cqw] w-[3.41463cqw]" style={{ position: "absolute", top: "0cqw", height: "3.41463cqw", background: "linear-gradient(225deg, rgb(255, 253, 253) 50%, rgb(188, 211, 238) 50%)", borderBottomLeftRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "2.68293cqw", height: "0.853659cqw", background: "rgb(188, 211, 238)", borderRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "4.39024cqw", height: "0.853659cqw", background: "rgb(188, 211, 238)", borderRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[4.14634cqw]" style={{ position: "absolute", top: "6.09756cqw", height: "0.853659cqw", background: "rgb(188, 211, 238)", borderRadius: "0.487805cqw" }} />
                <span className="left-[0.97561cqw]" style={{ position: "absolute", top: "7.80488cqw", padding: "0.365854cqw 1.21951cqw", borderRadius: "0.731707cqw", background: "rgb(59, 159, 192)", color: "rgb(255, 255, 255)", fontWeight: "800", fontSize: "1.70732cqw", letterSpacing: "0.0609756cqw", transform: "rotate(-14deg)" }}>JPG</span>
              </div>
              <div className="left-[9.02439cqw] w-[11.2195cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "35.6098cqw", height: "13.6585cqw", transform: "rotate(-14deg)", borderRadius: "1.21951cqw", background: "rgb(230, 246, 238)", overflow: "hidden" }}>
                <span className="left-[7.80488cqw] w-[3.41463cqw]" style={{ position: "absolute", top: "0cqw", height: "3.41463cqw", background: "linear-gradient(225deg, rgb(255, 253, 253) 50%, rgb(185, 226, 204) 50%)", borderBottomLeftRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "2.68293cqw", height: "0.853659cqw", background: "rgb(185, 226, 204)", borderRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "4.39024cqw", height: "0.853659cqw", background: "rgb(185, 226, 204)", borderRadius: "0.487805cqw" }} />
                <span className="left-[1.70732cqw] w-[4.14634cqw]" style={{ position: "absolute", top: "6.09756cqw", height: "0.853659cqw", background: "rgb(185, 226, 204)", borderRadius: "0.487805cqw" }} />
                <span className="left-[2.19512cqw]" style={{ position: "absolute", top: "8.53659cqw", padding: "0.365854cqw 1.21951cqw", borderRadius: "0.731707cqw", background: "rgb(79, 143, 230)", color: "rgb(255, 255, 255)", fontWeight: "800", fontSize: "1.70732cqw", letterSpacing: "0.0609756cqw", transform: "rotate(-14deg)" }}>PNG</span>
              </div>
              <div className="left-[5.85366cqw] w-[12.6829cqw] [box-shadow:rgba(214,_40,_57,_0.55)_0px_20px_36px_-12px]" style={{ position: "absolute", top: "11.7073cqw", height: "12.6829cqw", transform: "rotate(-15deg)", borderRadius: "2.92683cqw", background: "linear-gradient(160deg, rgb(239, 67, 81), rgb(208, 32, 47))" }} aria-hidden="true">
                <svg className="left-[0cqw] w-[12.6829cqw]" style={{ position: "absolute", top: "0cqw", height: "12.6829cqw" }} viewBox="0 0 32 32">
                  <path d="M7 3.5h12.5L25 9v19.5H7z" fill="#ffffff" />
                  <path d="M19.5 3.5V9H25z" fill="#f4bfc6" />
                  <path d="M8.34 15.8L10.47 13.67 13.82 13.67 15.96 15.8 8.34 18.86z" fill="#f27888" />
                  <path d="M8.34 18.86L15.96 15.8 15.96 26.48z" fill="#e94b5c" />
                  <path d="M23.58 15.8L21.45 13.67 18.09 13.67 15.96 15.8 23.58 18.86z" fill="#d62839" />
                  <path d="M23.58 18.86L15.96 15.8 15.96 26.48z" fill="#a8172b" />
                </svg>
              </div>
              <svg className="left-[13.9024cqw] w-[8.04878cqw]" style={{ position: "absolute", top: "24.3902cqw", height: "4.87805cqw" }} aria-hidden="true" viewBox="0 0 70 40">
                <path d="M4 6 C 14 28, 34 34, 58 28" fill="none" stroke="#f07885" strokeWidth="3" strokeLinecap="round" />
                <path d="M50 20 L60 28 L48 34" fill="none" stroke="#f07885" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="left-[21.7073cqw] w-[49.2683cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "5.85366cqw", height: "50cqw", borderRadius: "2.19512cqw", background: "rgb(255, 255, 255)", border: "0.121951cqw solid rgb(238, 236, 239)" } as CSSProperties} aria-hidden="true">
                <span className="left-[1.70732cqw] [gap:0.609756cqw]" style={{ position: "absolute", top: "1.95122cqw", display: "flex" }}>
                  <span className="w-[0.97561cqw]" style={{ height: "0.97561cqw", borderRadius: "50%", background: "rgb(255, 95, 87)" }} />
                  <span className="w-[0.97561cqw]" style={{ height: "0.97561cqw", borderRadius: "50%", background: "rgb(254, 188, 46)" }} />
                  <span className="w-[0.97561cqw]" style={{ height: "0.97561cqw", borderRadius: "50%", background: "rgb(40, 200, 64)" }} />
                </span>
                <span className="left-[8.78049cqw] w-[36.5854cqw]" style={{ position: "absolute", top: "1.70732cqw", height: "1.46341cqw", borderRadius: "0.731707cqw", background: "rgb(243, 242, 245)" }} />
                <div className="left-[1.21951cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "4.87805cqw", height: "43.9024cqw", borderRadius: "1.46341cqw", background: "rgb(248, 247, 249)" }}>
                  <div className={"left-[0.365854cqw] w-[5.36585cqw] [&]:flex-col [&]:items-center [gap:0.365854cqw]"} style={{ position: "absolute", top: "0.731707cqw", height: "6.34146cqw", display: "flex" }}>
                    <span className={"w-[4.39024cqw] [&]:items-center [&]:justify-center [box-shadow:rgba(214,_40,_57,_0.5)_0px_6px_12px_-4px]"} style={{ height: "4.39024cqw", borderRadius: "1.09756cqw", display: "flex", background: "rgb(232, 64, 79)", color: "rgb(255, 255, 255)" }}>
                      <svg className="w-[2.19512cqw]" style={{ height: "2.19512cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                        <path d="m15 5 4 4" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "1.03659cqw", color: "rgb(107, 104, 117)" }}>Edit</span>
                  </div>
                  <div className={"left-[0.365854cqw] w-[5.36585cqw] [&]:flex-col [&]:items-center [gap:0.365854cqw]"} style={{ position: "absolute", top: "8.04878cqw", height: "6.34146cqw", display: "flex" }}>
                    <span className={"w-[4.39024cqw] [&]:items-center [&]:justify-center [box-shadow:rgba(0,_0,_0,_0.06)_0px_1px_2px]"} style={{ height: "4.39024cqw", borderRadius: "1.09756cqw", display: "flex", background: "rgb(255, 255, 255)", color: "rgb(58, 55, 66)" }}>
                      <svg className="w-[2.19512cqw]" style={{ height: "2.19512cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                        <path d="M12 11h.01" />
                        <path d="M16 11h.01" />
                        <path d="M8 11h.01" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "1.03659cqw", color: "rgb(107, 104, 117)" }}>Annotate</span>
                  </div>
                  <div className={"left-[0.365854cqw] w-[5.36585cqw] [&]:flex-col [&]:items-center [gap:0.365854cqw]"} style={{ position: "absolute", top: "15.3659cqw", height: "6.34146cqw", display: "flex" }}>
                    <span className={"w-[4.39024cqw] [&]:items-center [&]:justify-center [box-shadow:rgba(0,_0,_0,_0.06)_0px_1px_2px]"} style={{ height: "4.39024cqw", borderRadius: "1.09756cqw", display: "flex", background: "rgb(255, 255, 255)", color: "rgb(58, 55, 66)" }}>
                      <svg className="w-[2.19512cqw]" style={{ height: "2.19512cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="7" height="7" x="3" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="14" rx="1" />
                        <rect width="7" height="7" x="3" y="14" rx="1" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "1.03659cqw", color: "rgb(107, 104, 117)" }}>Organize</span>
                  </div>
                  <div className={"left-[0.365854cqw] w-[5.36585cqw] [&]:flex-col [&]:items-center [gap:0.365854cqw]"} style={{ position: "absolute", top: "22.6829cqw", height: "6.34146cqw", display: "flex" }}>
                    <span className={"w-[4.39024cqw] [&]:items-center [&]:justify-center [box-shadow:rgba(0,_0,_0,_0.06)_0px_1px_2px]"} style={{ height: "4.39024cqw", borderRadius: "1.09756cqw", display: "flex", background: "rgb(255, 255, 255)", color: "rgb(58, 55, 66)" }}>
                      <svg className="w-[2.19512cqw]" style={{ height: "2.19512cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
                        <path d="M3 21h18" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "1.03659cqw", color: "rgb(107, 104, 117)" }}>Sign</span>
                  </div>
                  <div className={"left-[0.365854cqw] w-[5.36585cqw] [&]:flex-col [&]:items-center [gap:0.365854cqw]"} style={{ position: "absolute", top: "30cqw", height: "6.34146cqw", display: "flex" }}>
                    <span className={"w-[4.39024cqw] [&]:items-center [&]:justify-center [box-shadow:rgba(0,_0,_0,_0.06)_0px_1px_2px]"} style={{ height: "4.39024cqw", borderRadius: "1.09756cqw", display: "flex", background: "rgb(255, 255, 255)", color: "rgb(58, 55, 66)" }}>
                      <svg className="w-[2.19512cqw]" style={{ height: "2.19512cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </span>
                    <span style={{ fontSize: "1.03659cqw", color: "rgb(107, 104, 117)" }}>More</span>
                  </div>
                </div>
                <div className="left-[8.78049cqw] w-[38.7805cqw] [box-shadow:rgba(0,_0,_0,_0.04)_0px_1px_3px]" style={{ position: "absolute", top: "5.60976cqw", height: "42.9268cqw", borderRadius: "1.21951cqw", background: "rgb(255, 255, 255)", border: "0.121951cqw solid rgb(239, 238, 241)" } as CSSProperties}>
                  <span className="left-[1.70732cqw] w-[32.6829cqw]" style={{ position: "absolute", top: "3.17073cqw", height: "37.3171cqw", border: "0.182927cqw dashed rgb(240, 138, 151)", borderRadius: "0.365854cqw" } as CSSProperties} />
                  <span className="left-[1.09756cqw] w-[1.21951cqw]" style={{ position: "absolute", top: "2.56098cqw", height: "1.21951cqw", border: "0.182927cqw solid rgb(240, 138, 151)", background: "rgb(255, 255, 255)", borderRadius: "0.243902cqw" } as CSSProperties} />
                  <span className="left-[33.7805cqw] w-[1.21951cqw]" style={{ position: "absolute", top: "2.56098cqw", height: "1.21951cqw", border: "0.182927cqw solid rgb(240, 138, 151)", background: "rgb(255, 255, 255)", borderRadius: "0.243902cqw" } as CSSProperties} />
                  <span className="left-[1.09756cqw] w-[1.21951cqw]" style={{ position: "absolute", top: "39.878cqw", height: "1.21951cqw", border: "0.182927cqw solid rgb(240, 138, 151)", background: "rgb(255, 255, 255)", borderRadius: "0.243902cqw" } as CSSProperties} />
                  <span className="left-[33.7805cqw] w-[1.21951cqw]" style={{ position: "absolute", top: "39.878cqw", height: "1.21951cqw", border: "0.182927cqw solid rgb(240, 138, 151)", background: "rgb(255, 255, 255)", borderRadius: "0.243902cqw" } as CSSProperties} />
                  <span className={"left-[4.87805cqw] [&]:whitespace-nowrap"} style={{ position: "absolute", top: "6.34146cqw", fontSize: "2.80488cqw", fontWeight: "800", color: "rgb(23, 21, 29)", letterSpacing: "-0.0487805cqw" }} dir="auto">Your document</span>
                  <span className="left-[4.87805cqw] w-[25.6098cqw]" style={{ position: "absolute", top: "10.7317cqw", fontSize: "1.52439cqw", lineHeight: "1.55", color: "rgb(107, 104, 117)" }} dir="auto">Edit, sign and manage your PDFs in just a few clicks.</span>
                  <span className="left-[4.87805cqw] w-[19.7561cqw]" style={{ position: "absolute", top: "17.8049cqw", height: "1.09756cqw", borderRadius: "0.609756cqw", background: "rgb(238, 237, 241)" }} />
                  <span className="left-[4.87805cqw] w-[26.0976cqw]" style={{ position: "absolute", top: "20.7317cqw", height: "1.09756cqw", borderRadius: "0.609756cqw", background: "rgb(238, 237, 241)" }} />
                  <span className="left-[4.87805cqw] w-[20.9756cqw]" style={{ position: "absolute", top: "23.4146cqw", height: "1.09756cqw", borderRadius: "0.609756cqw", background: "rgb(238, 237, 241)" }} />
                  <div className="left-[5.60976cqw] w-[13.6585cqw] [box-shadow:rgba(0,_0,_0,_0.3)_0px_4px_10px_-4px]" style={{ position: "absolute", top: "27.561cqw", height: "8.53659cqw", borderRadius: "0.487805cqw", overflow: "hidden" }}>
                    <svg viewBox="0 0 112 70" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                      <defs>
                        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#7d9bb8" />
                          <stop offset="1" stopColor="#c9d6e2" />
                        </linearGradient>
                        <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#5c6673" />
                          <stop offset="1" stopColor="#2f363f" />
                        </linearGradient>
                      </defs>
                      <rect width="112" height="70" fill="url(#sky)" />
                      <path d="M0 58 L22 40 L36 48 L58 18 L72 34 L84 28 L112 52 L112 70 L0 70 Z" fill="url(#rock)" />
                      <path d="M58 18 L50 30 L55 29 L58 33 L62 28 L66 31 L72 34 Z M84 28 L80 33 L85 32 L90 34 Z" fill="#f4f7fb" />
                      <path d="M0 62 Q30 54 56 60 T112 58 L112 70 L0 70 Z" fill="#20262d" opacity="0.85" />
                    </svg>
                  </div>
                  <span className="left-[21.7073cqw] w-[9.7561cqw]" style={{ position: "absolute", top: "27.8049cqw", height: "1.09756cqw", borderRadius: "0.609756cqw", background: "rgb(238, 237, 241)" }} />
                  <span className="left-[21.7073cqw] w-[6.09756cqw]" style={{ position: "absolute", top: "30.2439cqw", height: "1.09756cqw", borderRadius: "0.609756cqw", background: "rgb(238, 237, 241)" }} />
                </div>
              </div>
              <div className={"left-[57.3171cqw] w-[30.4878cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px] [&]:items-center [&]:justify-center [gap:1.58537cqw]"} style={{ position: "absolute", top: "7.56098cqw", height: "7.07317cqw", borderRadius: "1.70732cqw", background: "rgb(255, 255, 255)", display: "flex" }} aria-hidden="true">
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
                </svg>
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="19" x2="10" y1="4" y2="4" />
                  <line x1="14" x2="5" y1="20" y2="20" />
                  <line x1="15" x2="9" y1="4" y2="20" />
                </svg>
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 4v6a6 6 0 0 0 12 0V4" />
                  <line x1="4" x2="20" y1="20" y2="20" />
                </svg>
                <span className="w-[0.487805cqw]" />
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 5H3" />
                  <path d="M15 12H3" />
                  <path d="M17 19H3" />
                </svg>
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 5H3" />
                  <path d="M17 12H7" />
                  <path d="M19 19H5" />
                </svg>
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 5H3" />
                  <path d="M21 12H9" />
                  <path d="M21 19H7" />
                </svg>
                <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw", color: "rgb(44, 42, 51)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 17H7A5 5 0 0 1 7 7h2" />
                  <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
                  <line x1="8" x2="16" y1="12" y2="12" />
                </svg>
              </div>
              <div className="left-[75.122cqw] w-[22.9268cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "17.561cqw", height: "11.2195cqw", borderRadius: "1.95122cqw", background: "rgb(255, 255, 255)" }} aria-hidden="true">
                <span className="left-[2.43902cqw]" style={{ position: "absolute", top: "4.87805cqw", fontSize: "2.43902cqw", color: "rgb(58, 55, 66)" }}>×</span>
                <span className="left-[5.12195cqw] w-[15.8537cqw]" style={{ position: "absolute", top: "8.04878cqw", height: "0.182927cqw", background: "rgb(240, 138, 151)" }} />
                <svg className="left-[4.87805cqw] w-[17.561cqw]" style={{ position: "absolute", top: "0.243902cqw", height: "8.04878cqw", transform: "rotate(-4deg)" }} viewBox="0 0 260 120" fill="none" stroke="#17151d" strokeLinecap="round" strokeLinejoin="round">
                  <path strokeWidth="3" d="M26 96 C 22 62, 42 20, 68 16 C 88 13, 84 40, 62 52 C 48 60, 36 58, 44 50 C 60 36, 94 40, 90 66 C 88 82, 72 98, 62 90 C 56 84, 80 70, 96 72 C 106 74, 98 88, 108 86 C 118 84, 120 66, 130 68 C 138 70, 132 86, 142 86 C 152 86, 156 64, 166 66 C 174 68, 168 84, 178 84 C 190 84, 198 62, 210 40 C 216 30, 222 34, 216 50 C 208 70, 206 86, 222 78" />
                  <path strokeWidth="2.2" d="M58 106 C 110 96, 180 88, 254 72" />
                </svg>
              </div>
              <nav className="left-[69.5122cqw] w-[24.6341cqw] [box-shadow:rgba(23,_21,_29,_0.16)_0px_18px_40px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "31.2195cqw", height: "24.3902cqw", borderRadius: "1.95122cqw", background: "rgb(255, 255, 255)", padding: "1.21951cqw" }} aria-label="Quick tools">
                <div>
                  <a className={"hidden items-center rounded-lg transition hover:bg-canvas \x73m:\x66lex"} style={{ gap: "1.46341cqw", padding: "1.09756cqw 0.97561cqw", fontSize: "1.70732cqw", color: "rgb(44, 42, 51)", fontWeight: "500" }} href="/merge-pdf">
                    <span className={"w-[3.17073cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.17073cqw", borderRadius: "0.853659cqw", background: "rgb(246, 245, 247)", display: "flex" }}>
                      <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="7" height="7" x="3" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="14" rx="1" />
                        <rect width="7" height="7" x="3" y="14" rx="1" />
                      </svg>
                    </span>
                    <span dir="auto">Merge PDF</span>
                  </a>
                  <span className={"flex items-center \x73m:\x68idden"} style={{ gap: "1.4634146341463417cqw", padding: "1.097560975609756cqw 0.975609756097561cqw", fontSize: "1.707317073170732cqw", color: "#2c2a33", fontWeight: "500" }} aria-hidden="true">
                    <span className={"w-[3.1707317073170733cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.1707317073170733cqw", borderRadius: "0.853658536585366cqw", background: "#f6f5f7", display: "flex" }}>
                      <svg className="w-[2.073170731707317cqw]" style={{ height: "2.073170731707317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="7" height="7" x="3" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="14" rx="1" />
                        <rect width="7" height="7" x="3" y="14" rx="1" />
                      </svg>
                    </span>
                    <span dir="auto">Merge PDF</span>
                  </span>
                </div>
                <div>
                  <a className={"hidden items-center rounded-lg transition hover:bg-canvas \x73m:\x66lex"} style={{ gap: "1.46341cqw", padding: "1.09756cqw 0.97561cqw", fontSize: "1.70732cqw", color: "rgb(44, 42, 51)", fontWeight: "500" }} href="/compress-pdf">
                    <span className={"w-[3.17073cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.17073cqw", borderRadius: "0.853659cqw", background: "rgb(246, 245, 247)", display: "flex" }}>
                      <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
                        <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
                        <path d="M15 4.2V9m0 0h4.8M15 9l6-6" />
                        <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />
                      </svg>
                    </span>
                    <span dir="auto">Compress PDF</span>
                  </a>
                  <span className={"flex items-center \x73m:\x68idden"} style={{ gap: "1.4634146341463417cqw", padding: "1.097560975609756cqw 0.975609756097561cqw", fontSize: "1.707317073170732cqw", color: "#2c2a33", fontWeight: "500" }} aria-hidden="true">
                    <span className={"w-[3.1707317073170733cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.1707317073170733cqw", borderRadius: "0.853658536585366cqw", background: "#f6f5f7", display: "flex" }}>
                      <svg className="w-[2.073170731707317cqw]" style={{ height: "2.073170731707317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
                        <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
                        <path d="M15 4.2V9m0 0h4.8M15 9l6-6" />
                        <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />
                      </svg>
                    </span>
                    <span dir="auto">Compress PDF</span>
                  </span>
                </div>
                <div>
                  <a className={"hidden items-center rounded-lg transition hover:bg-canvas \x73m:\x66lex"} style={{ gap: "1.46341cqw", padding: "1.09756cqw 0.97561cqw", fontSize: "1.70732cqw", color: "rgb(44, 42, 51)", fontWeight: "500" }} href="/jpg-to-pdf">
                    <span className={"w-[3.17073cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.17073cqw", borderRadius: "0.853659cqw", background: "rgb(246, 245, 247)", display: "flex" }}>
                      <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M2 15h10" />
                        <path d="m9 18 3-3-3-3" />
                      </svg>
                    </span>
                    <span dir="auto">Convert to PDF</span>
                  </a>
                  <span className={"flex items-center \x73m:\x68idden"} style={{ gap: "1.4634146341463417cqw", padding: "1.097560975609756cqw 0.975609756097561cqw", fontSize: "1.707317073170732cqw", color: "#2c2a33", fontWeight: "500" }} aria-hidden="true">
                    <span className={"w-[3.1707317073170733cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.1707317073170733cqw", borderRadius: "0.853658536585366cqw", background: "#f6f5f7", display: "flex" }}>
                      <svg className="w-[2.073170731707317cqw]" style={{ height: "2.073170731707317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1" />
                        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                        <path d="M2 15h10" />
                        <path d="m9 18 3-3-3-3" />
                      </svg>
                    </span>
                    <span dir="auto">Convert to PDF</span>
                  </span>
                </div>
                <div>
                  <a className={"hidden items-center rounded-lg transition hover:bg-canvas \x73m:\x66lex"} style={{ gap: "1.46341cqw", padding: "1.09756cqw 0.97561cqw", fontSize: "1.70732cqw", color: "rgb(44, 42, 51)", fontWeight: "500" }} href="/protect-pdf">
                    <span className={"w-[3.17073cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.17073cqw", borderRadius: "0.853659cqw", background: "rgb(246, 245, 247)", display: "flex" }}>
                      <svg className="w-[2.07317cqw]" style={{ height: "2.07317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <span dir="auto">Protect PDF</span>
                  </a>
                  <span className={"flex items-center \x73m:\x68idden"} style={{ gap: "1.4634146341463417cqw", padding: "1.097560975609756cqw 0.975609756097561cqw", fontSize: "1.707317073170732cqw", color: "#2c2a33", fontWeight: "500" }} aria-hidden="true">
                    <span className={"w-[3.1707317073170733cqw] [&]:items-center [&]:justify-center"} style={{ height: "3.1707317073170733cqw", borderRadius: "0.853658536585366cqw", background: "#f6f5f7", display: "flex" }}>
                      <svg className="w-[2.073170731707317cqw]" style={{ height: "2.073170731707317cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <span dir="auto">Protect PDF</span>
                  </span>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMostUsed() {
  return (
    <section className="mt-12" aria-labelledby="popular">
      <h2 className="mb-5 text-[1.9rem] font-extrabold tracking-[-0.03em]" id="popular">Most used</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/edit-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
              <path d="M14 2v5a1 1 0 0 0 1 1h5" />
              <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Edit PDF</span>
            <span className="block truncate text-sm text-muted">Add text and highlights to any PDF</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/merge-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
              <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
              <path d="m7 15 3 3" />
              <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
              <rect x="3" y="3" width="7" height="7" rx="1" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Merge PDF</span>
            <span className="block truncate text-sm text-muted">Combine multiple files</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/compress-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(223, 244, 248)", color: "rgb(14, 116, 144)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m14 10 7-7" />
              <path d="M20 10h-6V4" />
              <path d="m3 21 7-7" />
              <path d="M4 14h6v6" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Compress PDF</span>
            <span className="block truncate text-sm text-muted">Reduce file size</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/sign-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
              <path d="M3 21h18" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Sign PDF</span>
            <span className="block truncate text-sm text-muted">Draw, type or upload your signature</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/split-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="6" cy="6" r="3" />
              <path d="M8.12 8.12 12 12" />
              <path d="M20 4 8.12 15.88" />
              <circle cx="6" cy="18" r="3" />
              <path d="M14.8 14.8 20 20" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Split PDF</span>
            <span className="block truncate text-sm text-muted">Separate pages or ranges</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/jpg-to-pdf">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
              <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
              <circle cx="13" cy="7" r="1" fill="currentColor" />
              <rect x="8" y="2" width="14" height="14" rx="2" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">JPG to PDF</span>
            <span className="block truncate text-sm text-muted">Turn photos into a PDF</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/pdf-to-jpg">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
              <path d="M14 2v5a1 1 0 0 0 1 1h5" />
              <circle cx="10" cy="12" r="2" />
              <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">PDF to JPG</span>
            <span className="block truncate text-sm text-muted">Save pages as images</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a className={"group flex items-center gap-4 rounded-2xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35"} href="/fill-pdf-form">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
              <path d="M14 2v5a1 1 0 0 0 1 1h5" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-semibold">Fill PDF form</span>
            <span className="block truncate text-sm text-muted">Type into any form</span>
          </span>
          <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x360 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}

function ImportedSectionGetItDone() {
  return (
    <section className="mt-16" aria-labelledby="tasks">
      <div className="mb-6 max-w-2xl">
        <h2 className="text-[1.9rem] font-extrabold tracking-[-0.03em] [text-wrap:balance]" id="tasks">Get it done</h2>
        <p className="mt-1.5 text-[15px] text-muted">Common paperwork, step by step, with the right tool at each step.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Visa or passport application</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Photos and scans turned into PDF, every document in one file, and under the upload limit.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/jpg-to-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
                    <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
                    <circle cx="13" cy="7" r="1" fill="currentColor" />
                    <rect x="8" y="2" width="14" height="14" rx="2" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">JPG to PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/merge-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                    <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                    <path d="m7 15 3 3" />
                    <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Merge PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/compress-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(223, 244, 248)", color: "rgb(14, 116, 144)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m14 10 7-7" />
                    <path d="M20 10h-6V4" />
                    <path d="m3 21 7-7" />
                    <path d="M4 14h6v6" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Compress PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
                <path d="M3 21h18" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Sign a contract</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Fill in the fields, add your signature and lock the file before sending it.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/fill-pdf-form">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Fill PDF form</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/sign-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
                    <path d="M3 21h18" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Sign PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/protect-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(239, 233, 255)", color: "rgb(109, 63, 224)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="16" r="1" />
                    <rect x="3" y="10" width="18" height="12" rx="2" />
                    <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Protect PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <rect width="20" height="14" x="2" y="6" rx="2" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Apply for a job</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Your CV and cover letter as one light PDF that every recruiter can open.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/word-to-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <path d="M12 18v-6" />
                    <path d="m9 15 3 3 3-3" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Word to PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/merge-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                    <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                    <path d="m7 15 3 3" />
                    <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Merge PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/compress-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(223, 244, 248)", color: "rgb(14, 116, 144)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m14 10 7-7" />
                    <path d="M20 10h-6V4" />
                    <path d="m3 21 7-7" />
                    <path d="M4 14h6v6" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Compress PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 17V7" />
                <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
                <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Invoices and quotes</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Put your logo on the document cleanly, then make the file small enough to email.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/add-image-to-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 5h6" />
                    <path d="M19 2v6" />
                    <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    <circle cx="9" cy="9" r="2" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Add image to PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/compress-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(223, 244, 248)", color: "rgb(14, 116, 144)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m14 10 7-7" />
                    <path d="M20 10h-6V4" />
                    <path d="m3 21 7-7" />
                    <path d="M4 14h6v6" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Compress PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                <path d="M7 8h8" />
                <path d="M7 12h10" />
                <path d="M7 16h6" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Edit a scanned document</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Turn a scan into text you can copy, change and save as Word.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/ocr-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <circle cx="11.5" cy="14.5" r="2.5" />
                    <path d="M13.3 16.3 15 18" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">OCR PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/pdf-to-word">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 234)", color: "rgb(15, 138, 76)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">PDF to Word</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/edit-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 237, 239)", color: "rgb(214, 40, 57)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
                    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                    <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Edit PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
        <article className={"flex flex-col rounded-3xl \x62order \x62order-line bg-white p-5 \x73hadow-[\x30_1px_2px_rgb(\x323_21_29/\x30.\x304)] transition-colors \x68over:\x62order-ink/\x315"}>
          <div className="flex items-start gap-3.5">
            <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl \x62g-gradient-to-br \x66rom-[#\x662545f] \x74o-[#\x6341f31] text-white \x73hadow-sm \x73hadow-brand/\x325"}>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold leading-snug">Email a large PDF</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">Get under the attachment limit by compressing, splitting or removing pages.</p>
            </div>
          </div>
          <ol className={"mt-4 \x62order-t \x62order-line/\x370 pt-3"}>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/compress-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(223, 244, 248)", color: "rgb(14, 116, 144)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m14 10 7-7" />
                    <path d="M20 10h-6V4" />
                    <path d="m3 21 7-7" />
                    <path d="M4 14h6v6" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Compress PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <span className={"absolute \x73tart-[\x324px] top-[47px] h-[10px] w-px rounded-full \x62g-ink/\x315"} aria-hidden="true" />
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/split-pdf">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="6" cy="6" r="3" />
                    <path d="M8.12 8.12 12 12" />
                    <path d="M20 4 8.12 15.88" />
                    <circle cx="6" cy="18" r="3" />
                    <path d="M14.8 14.8 20 20" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Split PDF</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
            <li className="relative">
              <a className="group flex items-center gap-3 rounded-xl px-1.5 py-2 transition hover:bg-canvas" href="/delete-pdf-pages">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 243, 219)", color: "rgb(180, 83, 9)" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 text-[15px] font-semibold">Delete PDF pages</span>
                <svg className={"lucide-chevron-right shrink-0 \x74ext-muted/\x350 transition \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x74ext-ink \x72tl:\x2dscale-x-100 \x72tl:\x67roup-hover:\x2dtranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          </ol>
        </article>
      </div>
    </section>
  );
}

function ImportedSectionEveryPDFToolIn() {
  return (
    <section className="mt-16" aria-labelledby="all-tools">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight" id="all-tools">Every PDF tool, in one place</h2>
        <a className={"text-sm font-semibold text-brand \x68over:\x75nderline"} href="/pdf-tools">All 120 tools with descriptions</a>
      </div>
      <div className={"\x73pace-y-10"}>
        <section className={"\x73croll-mt-24"} id="edit" aria-labelledby="cat-Edit">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(214, 40, 57)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Edit">Edit &amp; sign</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Change text, sign, annotate, fill forms</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/edit-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Edit PDF</span>
                <span className="block text-sm leading-snug text-muted">Edit existing text in place, add images, sign, create form fields and redact for real.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/sign-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
                  <path d="M3 21h18" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Sign PDF</span>
                <span className="block text-sm leading-snug text-muted">Draw, type or upload your signature and place it.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/fill-pdf-form">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M10 9H8" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Fill PDF form</span>
                <span className="block text-sm leading-snug text-muted">Type into fields, tick boxes, then flatten.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/add-text-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v16" />
                  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
                  <path d="M9 20h6" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Add text to PDF</span>
                <span className="block text-sm leading-snug text-muted">Type anywhere on the page in any language.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/delete-text-from-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
                  <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
                  <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
                  <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
                  <path d="M9 6v12" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Delete text from PDF</span>
                <span className="block text-sm leading-snug text-muted">Remove words, lines or paragraphs from a PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/add-watermark">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
                  <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
                  <path d="M5 22h14" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Add watermark</span>
                <span className="block text-sm leading-snug text-muted">Stamp text across every page.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/redact-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 3a2 2 0 0 0-2 2" />
                  <path d="M19 3a2 2 0 0 1 2 2" />
                  <path d="M21 19a2 2 0 0 1-2 2" />
                  <path d="M5 21a2 2 0 0 1-2-2" />
                  <path d="M9 3h1" />
                  <path d="M9 21h1" />
                  <path d="M14 3h1" />
                  <path d="M14 21h1" />
                  <path d="M3 9v1" />
                  <path d="M21 9v1" />
                  <path d="M3 14v1" />
                  <path d="M21 14v1" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Redact PDF</span>
                <span className="block text-sm leading-snug text-muted">Permanently remove sensitive text and images.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#D62839", "--fold-color": "#FDEDEF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/add-page-numbers">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(253, 237, 239)", color: "rgb(168, 23, 43)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" x2="20" y1="9" y2="9" />
                  <line x1="4" x2="20" y1="15" y2="15" />
                  <line x1="10" x2="8" y1="3" y2="21" />
                  <line x1="16" x2="14" y1="3" y2="21" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Add page numbers</span>
                <span className="block text-sm leading-snug text-muted">Number pages in the position and style you choose.</span>
              </span>
            </a>
          </div>
          <a className={"mt-3 inline-flex items-center gap-1 text-sm font-semibold \x68over:\x75nderline"} style={{ color: "rgb(168, 23, 43)" }} href="/pdf-tools#edit">All 27{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </section>
        <section className={"\x73croll-mt-24"} id="organize" aria-labelledby="cat-Organize">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(180, 83, 9)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Organize">Organize</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Combine, split and rearrange pages</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/merge-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                  <path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
                  <path d="m7 15 3 3" />
                  <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Merge PDF</span>
                <span className="block text-sm leading-snug text-muted">Combine several PDFs into one, in your order.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/split-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="6" cy="6" r="3" />
                  <path d="M8.12 8.12 12 12" />
                  <path d="M20 4 8.12 15.88" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M14.8 14.8 20 20" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Split PDF</span>
                <span className="block text-sm leading-snug text-muted">Split into single pages, ranges or equal parts.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/organize-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m3 16 4 4 4-4" />
                  <path d="M7 20V4" />
                  <path d="m21 8-4-4-4 4" />
                  <path d="M17 4v16" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Organize PDF</span>
                <span className="block text-sm leading-snug text-muted">Reorder, rotate, delete, duplicate and insert pages.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/rotate-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Rotate PDF</span>
                <span className="block text-sm leading-snug text-muted">Rotate one page or all pages.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/delete-pdf-pages">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                  <path d="M3 6h18" />
                  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Delete PDF pages</span>
                <span className="block text-sm leading-snug text-muted">Remove unwanted pages from a PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/extract-pdf-pages">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.226 20.925A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.127" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="m5 11-3 3" />
                  <path d="m5 17-3-3h10" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Extract pages</span>
                <span className="block text-sm leading-snug text-muted">Save selected pages as a new PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/crop-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2v14a2 2 0 0 0 2 2h14" />
                  <path d="M18 22V8a2 2 0 0 0-2-2H2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Crop PDF</span>
                <span className="block text-sm leading-snug text-muted">Trim margins or cut pages to an area.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B45309", "--fold-color": "#FFF3DB", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/add-blank-page-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(255, 243, 219)", color: "rgb(146, 64, 14)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M9 15h6" />
                  <path d="M12 18v-6" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Add blank page</span>
                <span className="block text-sm leading-snug text-muted">Add empty pages anywhere in a PDF.</span>
              </span>
            </a>
          </div>
          <a className={"mt-3 inline-flex items-center gap-1 text-sm font-semibold \x68over:\x75nderline"} style={{ color: "rgb(146, 64, 14)" }} href="/pdf-tools#organize">All 18{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </section>
        <section className={"\x73croll-mt-24"} id="optimize" aria-labelledby="cat-Optimize">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(14, 116, 144)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Optimize">Optimize</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Compress, clean up and compare</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/compress-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m14 10 7-7" />
                  <path d="M20 10h-6V4" />
                  <path d="m3 21 7-7" />
                  <path d="M4 14h6v6" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Compress PDF</span>
                <span className="block text-sm leading-snug text-muted">Make your PDF smaller to email or upload.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/remove-blank-pages">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="m15 17 5 5" />
                  <path d="m20 17-5 5" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Remove blank pages</span>
                <span className="block text-sm leading-snug text-muted">Find and delete empty pages automatically.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/flatten-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Flatten PDF</span>
                <span className="block text-sm leading-snug text-muted">Lock form fields into the page content.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/repair-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Repair PDF</span>
                <span className="block text-sm leading-snug text-muted">Fix a damaged PDF that will not open.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/compare-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M9 10h6" />
                  <path d="M12 13V7" />
                  <path d="M9 17h6" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Compare PDFs</span>
                <span className="block text-sm leading-snug text-muted">See what changed between two versions.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/grayscale-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 18a6 6 0 0 0 0-12v12z" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Grayscale PDF</span>
                <span className="block text-sm leading-snug text-muted">Convert colors to black and white.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/pdf-word-count">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="7" cy="12" r="3" />
                  <path d="M10 9v6" />
                  <circle cx="17" cy="12" r="3" />
                  <path d="M14 7v8" />
                  <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>PDF Word Count</span>
                <span className="block text-sm leading-snug text-muted">Count words, characters and pages in a PDF, Word file or text.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0E7490", "--fold-color": "#DFF4F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/edit-pdf-metadata">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                  <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                  <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Edit metadata</span>
                <span className="block text-sm leading-snug text-muted">Change title, author, subject and keywords.</span>
              </span>
            </a>
          </div>
          <a className={"mt-3 inline-flex items-center gap-1 text-sm font-semibold \x68over:\x75nderline"} style={{ color: "rgb(11, 92, 114)" }} href="/pdf-tools#optimize">All 9{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          <p className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2 text-sm">
            <span className="me-1 text-muted">Compress to a size:</span>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-50kb">50 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-100kb">100 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-150kb">150 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-200kb">200 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-300kb">300 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-400kb">400 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-500kb">500 KB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-1mb">1 MB</a>
            <a className={"rounded-full px-3 py-1.5 font-medium transition \x68over:\x62rightness-95"} style={{ background: "rgb(223, 244, 248)", color: "rgb(11, 92, 114)" }} href="/compress-pdf-to-2mb">2 MB</a>
          </p>
        </section>
        <section className={"\x73croll-mt-24"} id="convert" aria-labelledby="cat-Convert">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(15, 138, 76)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Convert">Convert</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Images, text and scans to PDF and back</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/pdf-to-word">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M10 9H8" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>PDF to Word</span>
                <span className="block text-sm leading-snug text-muted">Turn a PDF into an editable DOCX.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/word-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M12 18v-6" />
                  <path d="m9 15 3 3 3-3" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Word to PDF</span>
                <span className="block text-sm leading-snug text-muted">Convert DOCX documents to PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/jpg-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
                  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
                  <circle cx="13" cy="7" r="1" fill="currentColor" />
                  <rect x="8" y="2" width="14" height="14" rx="2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>JPG to PDF</span>
                <span className="block text-sm leading-snug text-muted">Turn JPG photos and scans into a PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/pdf-to-jpg">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <circle cx="10" cy="12" r="2" />
                  <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>PDF to JPG</span>
                <span className="block text-sm leading-snug text-muted">Save each page as a JPG image.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/pdf-to-excel">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <path d="M8 13h2" />
                  <path d="M14 13h2" />
                  <path d="M8 17h2" />
                  <path d="M14 17h2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>PDF to Excel</span>
                <span className="block text-sm leading-snug text-muted">Pull tables out into XLSX or CSV.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/excel-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <line x1="3" x2="21" y1="9" y2="9" />
                  <line x1="3" x2="21" y1="15" y2="15" />
                  <line x1="9" x2="9" y1="9" y2="21" />
                  <line x1="15" x2="15" y1="9" y2="21" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Excel to PDF</span>
                <span className="block text-sm leading-snug text-muted">Convert spreadsheets to PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/powerpoint-to-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
                  <path d="M12 17v4" />
                  <path d="M8 21h8" />
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>PowerPoint to PDF</span>
                <span className="block text-sm leading-snug text-muted">Convert PPTX slides to PDF.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#0F8A4C", "--fold-color": "#E2F6EA", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/ocr-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(226, 246, 234)", color: "rgb(11, 107, 59)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                  <circle cx="11.5" cy="14.5" r="2.5" />
                  <path d="M13.3 16.3 15 18" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>OCR PDF</span>
                <span className="block text-sm leading-snug text-muted">Make scanned PDFs searchable and copyable.</span>
              </span>
            </a>
          </div>
          <a className={"mt-3 inline-flex items-center gap-1 text-sm font-semibold \x68over:\x75nderline"} style={{ color: "rgb(11, 107, 59)" }} href="/pdf-tools#convert">All 56{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </section>
        <section className={"\x73croll-mt-24"} id="security" aria-labelledby="cat-Security">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(109, 63, 224)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Security">Security</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Passwords and privacy</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#6D3FE0", "--fold-color": "#EFE9FF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/protect-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(239, 233, 255)", color: "rgb(85, 48, 194)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="16" r="1" />
                  <rect x="3" y="10" width="18" height="12" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Protect PDF</span>
                <span className="block text-sm leading-snug text-muted">Add a password and restrict printing or copying.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#6D3FE0", "--fold-color": "#EFE9FF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/unlock-pdf">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(239, 233, 255)", color: "rgb(85, 48, 194)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="16" r="1" />
                  <rect width="18" height="12" x="3" y="10" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 9.33-2.5" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Unlock PDF</span>
                <span className="block text-sm leading-snug text-muted">Remove the password from a PDF you can open.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#6D3FE0", "--fold-color": "#EFE9FF", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/remove-pdf-metadata">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(239, 233, 255)", color: "rgb(85, 48, 194)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                  <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                  <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                  <path d="M2 12a10 10 0 0 1 18-6" />
                  <path d="M2 16h.01" />
                  <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                  <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                  <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                  <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Remove metadata</span>
                <span className="block text-sm leading-snug text-muted">Strip author, software and other hidden info.</span>
              </span>
            </a>
          </div>
        </section>
        <section className={"\x73croll-mt-24"} id="image" aria-labelledby="cat-Image">
          <div className="mb-3 flex items-baseline gap-3">
            <span className={"h-3 w-3 shrink-0 \x74ranslate-y-[\x2d1px] rounded-full"} style={{ background: "rgb(176, 23, 154)" }} />
            <h3 className="text-xl font-bold tracking-tight" id="cat-Image">Image tools</h3>
            <span className={"hidden text-sm text-muted \x73m:\x69nline"}>Compress and convert images</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B0179A", "--fold-color": "#FCE8F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/compress-image">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(252, 232, 248)", color: "rgb(142, 18, 124)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
                  <line x1="16" x2="22" y1="5" y2="5" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>Compress Image</span>
                <span className="block text-sm leading-snug text-muted">Make JPG, PNG and HEIC photos smaller, or fit them under 20 KB, 50 KB or 100 KB.</span>
              </span>
            </a>
            <a className={"fold-hover group flex items-start gap-3 rounded-2xl \x62order \x62order-line bg-white p-4 transition \x68over:\x62order-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-accent)\x5f35%,\x76ar(\x2d-color-line))] \x68over:\x73hadow-lg \x68over:\x73hadow-ink/\x35 \x66ocus-visible:\x6futline-2"} style={{ "--accent": "#B0179A", "--fold-color": "#FCE8F8", "--fold-bg": "var(--color-canvas)" } as CSSProperties} href="/heic-to-jpg">
              <span className={"flex shrink-0 items-center justify-center rounded-xl transition \x67roup-hover:\x73cale-105 h-11 w-11"} style={{ background: "rgb(252, 232, 248)", color: "rgb(142, 18, 124)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                  <path d="M12 18h.01" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className={"block font-semibold transition \x67roup-hover:\x74ext-[\x76ar(\x2d-accent)]"}>HEIC to JPG</span>
                <span className="block text-sm leading-snug text-muted">Convert iPhone HEIC photos to JPG that open everywhere.</span>
              </span>
            </a>
          </div>
          <a className={"mt-3 inline-flex items-center gap-1 text-sm font-semibold \x68over:\x75nderline"} style={{ color: "rgb(142, 18, 124)" }} href="/pdf-tools#image">All 7{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionFreeShouldnTStop() {
  return (
    <section className={"soft-pattern mt-20 \x62order-y \x62order-line/\x360"} aria-labelledby="why">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="min-w-0">
          <p className={"inline-flex items-center gap-2 rounded-full \x62g-[#\x653f6ea] px-3.5 py-1.5 text-sm font-semibold \x74ext-[#\x30b7a43]"}><svg className={"\x66ill-[#\x30F8A4C] text-white"} xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg> Free for everyday use • No signup • No watermark</p>
          <h2 className="mt-5 text-[clamp(2rem,3.1vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em]" id="why">Free shouldn’t stop at the <span className={"\x62g-gradient-to-r \x66rom-[#\x660697a] \x76ia-[#\x6462839] \x74o-[#\x618172b] bg-clip-text text-transparent"}>download</span> button.</h2>
          <p className="mt-5 max-w-[56ch] text-[16.5px] leading-[1.6] text-muted">We got tired of “free” PDF tools that let you edit for ten minutes, then ask you to pay to download. So we built one that doesn’t: the limits are stated before you start, there is no signup and no watermark, and what you make is yours to download.</p>
          <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.6] text-muted">Because the work happens in your browser, there is nothing to upload and nothing for us to keep. That is what makes it private, and what lets us keep it free.</p>
          <a className={"mt-6 inline-flex items-center gap-1.5 text-[17px] font-semibold text-brand \x68over:\x75nderline"} href="/about">Read our story{" "}<svg className="lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          <div className="-mt-4 ps-[18%] sm:-mt-6 sm:ps-[24%]">
            <div className="relative w-full max-w-[420px] select-none [container-type:inline-size]" dir="ltr" aria-hidden="true">
              <div className="relative w-full" style={{ aspectRatio: "400 / 270" }}>
                <svg className={"pointer-events-none \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32"} style={{ position: "absolute", left: "7.5cqw", top: "17.5cqw", width: "11.5cqw", height: "11.5cqw" }} aria-hidden="true" viewBox="-24 -24 48 48" width="44" height="44">
                  <path d="M-8.00 0.14 L-17.00 0.30 M-6.55 -4.59 L-17.20 -12.05 M-2.60 -7.56 L-5.53 -16.07" stroke="#e8495c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                </svg>
                <div className="left-[9cqw] w-[44cqw] [box-shadow:rgba(23,_21,_29,_0.18)_0px_16px_34px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px]" style={{ position: "absolute", top: "16.5cqw", height: "49cqw", transform: "rotate(-13deg)", borderRadius: "4.5cqw", background: "linear-gradient(rgb(255, 255, 255), rgb(247, 246, 248))" }}>
                  <span className="left-[8cqw] w-[27.5cqw]" style={{ position: "absolute", top: "33cqw", height: "2cqw", borderRadius: "1cqw", background: "rgb(230, 228, 234)" }} />
                  <span className="left-[8cqw] w-[23cqw]" style={{ position: "absolute", top: "37cqw", height: "2cqw", borderRadius: "1cqw", background: "rgb(230, 228, 234)" }} />
                  <span className="left-[8cqw] w-[17.5cqw]" style={{ position: "absolute", top: "41cqw", height: "2cqw", borderRadius: "1cqw", background: "rgb(230, 228, 234)" }} />
                </div>
                <div className="left-[16.5cqw] w-[21.5cqw] [box-shadow:rgba(214,_40,_57,_0.55)_0px_16px_28px_-10px]" style={{ position: "absolute", top: "14.5cqw", height: "23cqw", transform: "rotate(-16deg)", borderRadius: "3.5cqw", background: "linear-gradient(160deg, rgb(239, 67, 81), rgb(208, 32, 47))" }}>
                  <span className="left-[15.5cqw] w-[6cqw]" style={{ position: "absolute", top: "0cqw", height: "6cqw", background: "linear-gradient(225deg, rgb(255, 255, 255) 50%, rgb(246, 163, 173) 50%)", borderBottomLeftRadius: "1.5cqw", borderTopRightRadius: "3.5cqw" }} />
                  <svg className="left-[6cqw] w-[9.5cqw]" style={{ position: "absolute", top: "3.5cqw", height: "9.5cqw" }} viewBox="0 0 40 40">
                    <path d="M12 5h11l7 7v21H12z" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
                    <path d="M23 5v7h7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
                    <path d="M16.5 20h9M16.5 25h6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                  <span className="left-[0cqw] w-[21.5cqw]" style={{ position: "absolute", top: "14.5cqw", textAlign: "center", color: "rgb(255, 255, 255)", fontWeight: "800", fontSize: "3.75cqw", letterSpacing: "0.2cqw" }}>PDF</span>
                </div>
                <svg className="left-[0cqw] w-[100cqw]" style={{ position: "absolute", top: "0cqw", height: "67.5cqw" }} viewBox="0 0 400 270">
                  <path d="M262 52 C 262 96, 238 128, 206 150" fill="none" stroke="#f08a97" strokeWidth="2" strokeDasharray="5 5" />
                  <path d="M232 128 C 256 108, 290 100, 318 108" fill="none" stroke="#f08a97" strokeWidth="2" strokeDasharray="5 5" />
                </svg>
                <div className={"right-[14cqw] min-w-[40.5cqw] [&]:whitespace-nowrap [box-shadow:rgba(15,_138,_76,_0.5)_0px_12px_24px_-10px] [&]:items-center [gap:2cqw]"} style={{ position: "absolute", top: "1cqw", height: "11cqw", transform: "rotate(8deg)", borderRadius: "2.5cqw", background: "linear-gradient(90deg, rgb(52, 196, 138), rgb(71, 211, 154))", display: "flex", padding: "0px 3.5cqw", color: "rgb(255, 255, 255)", fontWeight: "600", fontSize: "4.25cqw" }}><svg className="w-[4.25cqw] [flex-shrink:0]" style={{ height: "4.25cqw" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 21h8" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /></svg> <span style={{ lineHeight: "1" }} dir="auto">Edit for free</span><span className="left-[2cqw] w-[3.5cqw] [z-index:-1]" style={{ position: "absolute", top: "9cqw", height: "3.5cqw", background: "rgb(52, 196, 138)", transform: "rotate(45deg)", borderRadius: "0.5cqw" }} /></div>
                <div className={"left-[80.5cqw] w-[15.5cqw] [box-shadow:rgba(23,_21,_29,_0.18)_0px_16px_34px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px] [&]:items-center [&]:justify-center"} style={{ position: "absolute", top: "23cqw", height: "15cqw", transform: "rotate(-8deg)", borderRadius: "3.5cqw", background: "linear-gradient(160deg, rgb(230, 241, 255), rgb(212, 230, 253))", display: "flex" }}>
                  <svg className="w-[7.5cqw]" style={{ height: "7.5cqw", color: "rgb(47, 123, 229)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 13v8" />
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                    <path d="m8 17 4-4 4 4" />
                  </svg>
                </div>
                <div className={"left-[64cqw] w-[15.5cqw] [box-shadow:rgba(23,_21,_29,_0.18)_0px_16px_34px_-12px,_rgba(23,_21,_29,_0.05)_0px_2px_6px] [&]:items-center [&]:justify-center"} style={{ position: "absolute", top: "40cqw", height: "15.5cqw", transform: "rotate(-8deg)", borderRadius: "3.5cqw", background: "linear-gradient(160deg, rgb(255, 227, 239), rgb(252, 207, 226))", display: "flex" }}>
                  <svg className="w-[7cqw]" style={{ height: "7cqw", color: "rgb(227, 48, 122)" }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="16" r="1" />
                    <rect x="3" y="10" width="18" height="12" rx="2" />
                    <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative min-w-0">
          <svg className={"pointer-events-none \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 absolute \x73tart-full top-0 z-10 hidden \x73m:\x62lock \x72tl:\x2dscale-x-100"} style={{ marginInlineStart: "4px", marginTop: "-4px" }} aria-hidden="true" viewBox="-24 -24 48 48" width="52" height="52">
            <path d="M0.56 -7.98 L1.19 -16.96 M5.14 -6.13 L13.50 -16.09 M7.76 -1.94 L16.50 -4.11" stroke="#e8495c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </svg>
          <ul className={"\x73pace-y-3 \x73m:\x68idden"} aria-label="PDFkind compared with typical free PDF websites">
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#fde8ea", color: "#e8404f" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 13v8l-4-4" />
                    <path d="m12 21 4-4" />
                    <path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Pay or sign up to download your edited file</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x662545f] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></span>Often</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never</span>
                </div>
              </div>
            </li>
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#e6eeff", color: "#3d6be0" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Watermark on the result</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never</span>
                </div>
              </div>
            </li>
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#e2f6ec", color: "#1aa35a" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 13v8" />
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                    <path d="m8 17 4-4 4 4" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Files uploaded to a server</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x662545f] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></span>Often</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never. Everything runs on your device</span>
                </div>
              </div>
            </li>
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#fff1df", color: "#f08a14" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Daily limit on tasks</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>None, except 1 edited document and 3 Office conversions a day</span>
                </div>
              </div>
            </li>
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#efe9ff", color: "#6d3fe0" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
                    <path d="M22 9v7" />
                    <path d="M3.304 13h6.392" />
                    <circle cx="18.5" cy="12.5" r="3.5" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Edited text loses its original font</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>No. The original font is reused</span>
                </div>
              </div>
            </li>
            <li className={"rounded-2xl \x62order \x62order-line bg-white p-4 \x73hadow-sm"}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "#e0f5f8", color: "#0e8ea3" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 8 6 6" />
                    <path d="m4 14 6-6 2-3" />
                    <path d="M2 5h12" />
                    <path d="M7 2h1" />
                    <path d="m22 22-5-10-5 10" />
                    <path d="M14 18h6" />
                  </svg>
                </span>
                <span className="font-medium leading-snug">Arabic text breaks or isn’t supported</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5">
                  <span className="mb-1 block text-xs text-muted">Typical free PDF site</span>
                  <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                </div>
                <div className={"rounded-xl \x62g-[#\x66df1f3] p-2.5"}>
                  <span className="mb-1 block text-xs font-semibold text-brand">PDFkind</span>
                  <span className="flex items-start gap-2"><span className={"mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>No. 20+ fonts with right-to-left shaping</span>
                </div>
              </div>
            </li>
          </ul>
          <div className={"hidden overflow-x-auto rounded-[22px] \x62order \x62order-line bg-white \x73hadow-[\x30_24px_60px_-28px_rgb(\x323_21_29/\x30.\x322)] \x73m:\x62lock"}>
            <table className="w-full min-w-[600px] border-collapse text-start text-[15.5px]">
              <caption className={"\x73r-only"}>PDFkind compared with typical free PDF websites</caption>
              <colgroup>
                <col className="w-[42%]" />
                <col className="w-[25%]" />
                <col className="w-[33%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className="p-5" scope="col">
                    <span className={"\x73r-only"}>What happens</span>
                  </th>
                  <th className={"\x62order-s \x62order-line p-5 font-normal"} scope="col">
                    <span className="flex items-center gap-3 text-[15px] leading-snug text-muted"><span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-canvas \x74ext-ink/\x370 \x72ing-1 \x72ing-line"}><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg></span>Typical free PDF site</span>
                  </th>
                  <th className={"\x72ounded-se-[\x322px] \x62g-[#\x66df1f3] p-5"} scope="col">
                    <span className="flex items-center gap-3">
                      <svg width="42" height="42" viewBox="0 0 32 32" aria-hidden="true">
                        <rect width="32" height="32" rx="8" fill="var(--color-brand, #d62839)" />
                        <path d="M7 3.5h12.5L25 9v19.5H7z" fill="#ffffff" />
                        <path d="M19.5 3.5V9H25z" fill="#f4bfc6" />
                        <path d="M8.34 15.8L10.47 13.67 13.82 13.67 15.96 15.8 8.34 18.86z" fill="#f27888" />
                        <path d="M8.34 18.86L15.96 15.8 15.96 26.48z" fill="#e94b5c" />
                        <path d="M23.58 15.8L21.45 13.67 18.09 13.67 15.96 15.8 23.58 18.86z" fill="#d62839" />
                        <path d="M23.58 18.86L15.96 15.8 15.96 26.48z" fill="#a8172b" />
                      </svg>
                      <span className="inline-block whitespace-nowrap font-display leading-none tracking-[-0.03em] text-ink text-[23px]">
                        <span className={"\x61lign-[\x30.\x312em] text-[0.72em] font-bold tracking-[0.02em] text-brand"}>PDF</span>
                        <span className="font-extrabold">k<span className="relative inline-block"><span className="inline-block leading-none [clip-path:inset(0.46em_0_0_0)]">i</span><svg className={"absolute -top-[0.04em] left-1/2 h-[0.42em] w-[0.42em] \x2dtranslate-x-1/\x32"} viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="heart-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#000" stopOpacity="0.08" /></linearGradient></defs><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="#f27888" /><path d="M3.5 15.5L16 10.5 16 28z" fill="#e94b5c" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="#d62839" /><path d="M28.5 15.5L16 10.5 16 28z" fill="#a8172b" /><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="url(#heart-light)" /><path d="M3.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="url(#heart-light)" /><path d="M28.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /></svg></span>nd</span>
                      </span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(253, 232, 234)", color: "rgb(232, 64, 79)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 13v8l-4-4" />
                          <path d="m12 21 4-4" />
                          <path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Pay or sign up to download your edited file</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x662545f] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></span>Often</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never</span>
                  </td>
                </tr>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(230, 238, 255)", color: "rgb(61, 107, 224)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                          <circle cx="9" cy="9" r="2" />
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Watermark on the result</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never</span>
                  </td>
                </tr>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(226, 246, 236)", color: "rgb(26, 163, 90)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 13v8" />
                          <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                          <path d="m8 17 4-4 4 4" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Files uploaded to a server</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x662545f] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></span>Often</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Never. Everything runs on your device</span>
                  </td>
                </tr>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(255, 241, 223)", color: "rgb(240, 138, 20)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Daily limit on tasks</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>None, except 1 edited document and 3 Office conversions a day</span>
                  </td>
                </tr>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(239, 233, 255)", color: "rgb(109, 63, 224)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
                          <path d="M22 9v7" />
                          <path d="M3.304 13h6.392" />
                          <circle cx="18.5" cy="12.5" r="3.5" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Edited text loses its original font</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>No. The original font is reused</span>
                  </td>
                </tr>
                <tr className={"\x62order-t \x62order-line"}>
                  <th className="px-5 py-4 font-normal" scope="row">
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgb(224, 245, 248)", color: "rgb(14, 142, 163)" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m5 8 6 6" />
                          <path d="m4 14 6-6 2-3" />
                          <path d="M2 5h12" />
                          <path d="M7 2h1" />
                          <path d="m22 22-5-10-5 10" />
                          <path d="M14 18h6" />
                        </svg>
                      </span>
                      <span className="leading-snug text-ink">Arabic text breaks or isn’t supported</span>
                    </span>
                  </th>
                  <td className={"\x62order-s \x62order-line px-5 py-4"}>
                    <span className="flex items-center gap-3 text-muted"><span className={"flex h-6 w-6 items-center justify-center rounded-full \x62g-[#\x37c7a85] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></span>Sometimes</span>
                  </td>
                  <td className={"\x62g-[#\x66df1f3] px-5 py-4 \x72ounded-ee-[\x322px]"}>
                    <span className="flex items-center gap-3 leading-snug text-ink"><span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full \x62g-[#\x31aa35a] text-white"}><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>No. 20+ fonts with right-to-left shaping</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionGuidesAndHowTos() {
  return (
    <section className="mt-20" aria-labelledby="home-guides">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight" id="home-guides">Guides and how-tos</h2>
        <a className={"inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-deep \x68over:\x75nderline"} href="/guides">See all guides{" "}<svg className="lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <a className={"group flex flex-col overflow-hidden rounded-2xl \x62order \x62order-line bg-white transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x62order-ink/\x315 \x68over:\x73hadow-[\x30_18px_40px_-24px_rgb(\x323_21_29/\x30.\x335)]"} href="/guides/how-to-edit-a-pdf">
          <div className={"relative overflow-hidden \x62order-line aspect-[16/9] \x62order-b"} style={{ background: "rgb(253, 237, 239)" }}>
            <img className={"h-full w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/81109b2027e072a8.webp" alt="" loading="lazy" width="960" height="552" />
            <span className={"absolute \x73tart-3 top-3 inline-flex items-center gap-1.5 rounded-lg \x62g-white/\x395 py-1 pe-2.5 ps-1.5 text-[12px] font-semibold \x73hadow-sm"} style={{ color: "rgb(168, 23, 43)" }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" /></svg>{" "}Edit PDF</span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className={"font-bold leading-snug tracking-[-0.01em] \x67roup-hover:\x74ext-brand-deep text-[18px]"}>How to edit text in a PDF without Acrobat</h3>
            <p className={"mt-2 leading-relaxed text-muted \x6cine-clamp-3 text-[14.5px]"}>Change text in a PDF without Acrobat: double-click a line, type, download. Add images and links too. Free in your browser, no signup, no watermark, no upload.</p>
            <div className="flex items-center justify-between pt-5 text-[13px] text-muted mt-auto">
              <span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>{" "}6 min read</span>
              <span className="inline-flex items-center gap-1 font-semibold text-brand-deep">Read the guide{" "}<svg className={"lucide-arrow-right transition \x67roup-hover:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </div>
        </a>
        <a className={"group flex flex-col overflow-hidden rounded-2xl \x62order \x62order-line bg-white transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x62order-ink/\x315 \x68over:\x73hadow-[\x30_18px_40px_-24px_rgb(\x323_21_29/\x30.\x335)]"} href="/guides/how-to-sign-a-pdf">
          <div className={"relative overflow-hidden \x62order-line aspect-[16/9] \x62order-b"} style={{ background: "rgb(253, 237, 239)" }}>
            <img className={"h-full w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/f70780f9fb69e936.webp" alt="" loading="lazy" width="960" height="552" />
            <span className={"absolute \x73tart-3 top-3 inline-flex items-center gap-1.5 rounded-lg \x62g-white/\x395 py-1 pe-2.5 ps-1.5 text-[12px] font-semibold \x73hadow-sm"} style={{ color: "rgb(168, 23, 43)" }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" /><path d="M3 21h18" /></svg>{" "}Sign PDF</span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className={"font-bold leading-snug tracking-[-0.01em] \x67roup-hover:\x74ext-brand-deep text-[18px]"}>How to sign a PDF</h3>
            <p className={"mt-2 leading-relaxed text-muted \x6cine-clamp-3 text-[14.5px]"}>Sign a PDF by drawing, typing or uploading your signature, on iPhone, Android or a computer. Free, no account, no watermark; the file stays on your device.</p>
            <div className="flex items-center justify-between pt-5 text-[13px] text-muted mt-auto">
              <span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>{" "}5 min read</span>
              <span className="inline-flex items-center gap-1 font-semibold text-brand-deep">Read the guide{" "}<svg className={"lucide-arrow-right transition \x67roup-hover:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </div>
        </a>
        <a className={"group flex flex-col overflow-hidden rounded-2xl \x62order \x62order-line bg-white transition \x68over:\x2dtranslate-y-0.\x35 \x68over:\x62order-ink/\x315 \x68over:\x73hadow-[\x30_18px_40px_-24px_rgb(\x323_21_29/\x30.\x335)]"} href="/guides/how-to-reduce-pdf-size">
          <div className={"relative overflow-hidden \x62order-line aspect-[16/9] \x62order-b"} style={{ background: "rgb(223, 244, 248)" }}>
            <img className={"h-full w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-[\x31.\x303]"} src="/site-assets/de591e6f004deab6.webp" alt="" loading="lazy" width="960" height="552" />
            <span className={"absolute \x73tart-3 top-3 inline-flex items-center gap-1.5 rounded-lg \x62g-white/\x395 py-1 pe-2.5 ps-1.5 text-[12px] font-semibold \x73hadow-sm"} style={{ color: "rgb(11, 92, 114)" }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 10 7-7" /><path d="M20 10h-6V4" /><path d="m3 21 7-7" /><path d="M4 14h6v6" /></svg>{" "}Compress PDF</span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className={"font-bold leading-snug tracking-[-0.01em] \x67roup-hover:\x74ext-brand-deep text-[18px]"}>How to reduce PDF file size</h3>
            <p className={"mt-2 leading-relaxed text-muted \x6cine-clamp-3 text-[14.5px]"}>Make a PDF smaller to fit Gmail, Outlook or upload portal limits. Pick a compression level, check the new size and download. Free, processed on your device.</p>
            <div className="flex items-center justify-between pt-5 text-[13px] text-muted mt-auto">
              <span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>{" "}5 min read</span>
              <span className="inline-flex items-center gap-1 font-semibold text-brand-deep">Read the guide{" "}<svg className={"lucide-arrow-right transition \x67roup-hover:\x74ranslate-x-0.\x35"} xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function ImportedSectionPutPDFkindOnYour() {
  return (
    <section className={"mt-20 grid gap-8 rounded-3xl \x62order \x62order-line bg-white p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] \x6cg:\x69tems-center"} aria-labelledby="home-embed">
      <div>
        <h2 className={"text-2xl font-bold tracking-tight \x73m:\x74ext-[\x31.\x39rem]"} id="home-embed">Put PDFkind on your website</h2>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">Give your visitors any of our 120 tools on your own pages, and stop “file too big” errors on your forms. Files stay in their browser.</p>
        <ul className="mt-5 grid gap-2.5">
          <li className="flex items-start gap-2.5 text-[15px]"><svg className={"mt-0.5 shrink-0 \x74ext-[#\x31f9d55]"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> Free, with no ads in embeds</li>
          <li className="flex items-start gap-2.5 text-[15px]"><svg className={"mt-0.5 shrink-0 \x74ext-[#\x31f9d55]"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> One line of code, works with WordPress and any site</li>
          <li className="flex items-start gap-2.5 text-[15px]"><svg className={"mt-0.5 shrink-0 \x74ext-[#\x31f9d55]"} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> 16 languages and your own colors</li>
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-deep" href="/developers/code-generator"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>{" "}Get the code</a>
          <a className={"inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-deep \x68over:\x75nderline"} href="/developers">How it works{" "}<svg className={"lucide-arrow-right \x72tl:\x72otate-180"} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
        </div>
      </div>
      <pre className={"overflow-x-auto rounded-2xl \x62g-[#\x317151d] p-5 text-left text-[13px] leading-relaxed \x74ext-[#\x659e6ef]"} dir="ltr" aria-hidden="true">
        <code><span className={"\x74ext-[#\x38f8a9c]"}>&lt;!-- a full tool on your page --&gt;</span>{"\n"}<span className={"\x74ext-[#\x66f9aa5]"}>&lt;div</span>{" "}<span className={"\x74ext-[#\x39ad1ff]"}>data-pdfkind-tool</span>=<span className={"\x74ext-[#\x628e99a]"}>"merge-pdf"</span><span className={"\x74ext-[#\x66f9aa5]"}>&gt;&lt;/div&gt;</span>{"\n\n"}<span className={"\x74ext-[#\x38f8a9c]"}>&lt;!-- big uploads shrink before sending --&gt;</span>{"\n"}<span className={"\x74ext-[#\x66f9aa5]"}>&lt;input</span>{" "}<span className={"\x74ext-[#\x39ad1ff]"}>type</span>=<span className={"\x74ext-[#\x628e99a]"}>"file"</span>{" "}<span className={"\x74ext-[#\x39ad1ff]"}>data-pdfkind-max</span>=<span className={"\x74ext-[#\x628e99a]"}>"5MB"</span><span className={"\x74ext-[#\x66f9aa5]"}>&gt;</span>{"\n\n"}<span className={"\x74ext-[#\x66f9aa5]"}>&lt;script</span>{" "}<span className={"\x74ext-[#\x39ad1ff]"}>src</span>=<span className={"\x74ext-[#\x628e99a]"}>"https://pdfkind.com/embed.js"</span>{" "}<span className={"\x74ext-[#\x39ad1ff]"}>defer</span><span className={"\x74ext-[#\x66f9aa5]"}>&gt;&lt;/script&gt;</span></code>
      </pre>
    </section>
  );
}

function ImportedSectionFrequentlyAskedQuestions() {
  return (
    <section className="mt-20" aria-labelledby="home-faq">
      <h2 className="mb-5 text-2xl font-bold tracking-tight" id="home-faq">Frequently asked questions</h2>
      <div className={"\x64ivide-y \x64ivide-line rounded-2xl \x62order \x62order-line bg-white"}>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Is PDFkind really free?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Yes, for everyday use. The tools work with no signup and no watermark, and nothing is held back at download. The free plan has limits, stated up front; PDFkind Pro removes them.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Are my files uploaded?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">No. PDFs and images are processed by your browser on your own device. They are never sent to us, which also makes the tools fast with large files.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can I edit the text that is already in a PDF?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Yes. Open Replace text in PDF and double-click a line or a whole paragraph, even vertical or slanted text: the original font, size and color are kept whenever possible, and the lines reflow as you type. On the free plan this works on 1 document a day; in the full editor it is part of Pro.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Does it work on a phone?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Yes. Every tool works in any modern browser on Windows, macOS, Linux, Android and iPhone, and the scanner uses your phone’s camera.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">What happens if I close the tab by mistake?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">The editor autosaves your work on your device. Reopen it and click “Continue editing”.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Which languages are supported?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Text in any language can be added or edited, including Arabic, with correct right-to-left shaping. OCR reads English, French, Arabic, Spanish, German, Italian, Portuguese, Dutch and Turkish, and the site itself is available in 16 languages.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">How does PDFkind make money?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Through PDFkind Pro, a paid plan that removes the limits of the free plan. We never see your files: they are processed on your device and never uploaded.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Is there a file size or page limit?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Free use covers files up to 50 MB and 200 pages, 5 files at a time (10 when merging), OCR on 10 pages per document and 3 Office conversions a day. PDFkind Pro removes these limits. In the editor, adding text and highlights is free for 1 document a day; the other editor tools need Pro.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Do I need to install anything?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">No. Every tool runs in your browser with nothing to download, no extension and no account. It works in Chrome, Safari, Edge and Firefox.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Will my PDF get a watermark?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Never. Files you edit, merge, compress or convert come back clean, with no watermark, logo or added page.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can I sign a PDF with my own signature?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Yes. Draw it with your mouse or finger, type it in a handwriting font or upload a photo of it, then place it anywhere on the page.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can I edit a scanned PDF?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Yes, with Pro: open it in the editor and choose “Make scanned text editable”, and the recognized text can be changed like normal text. For free, OCR PDF makes a scan searchable and copyable (10 pages per document on the free plan).</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can I convert Word, Excel or PowerPoint files to PDF?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Word (.docx), Excel (.xlsx, .xls, .ods, .csv) and PowerPoint (.pptx) files convert to PDF in your browser, as do EPUB e-books, HTML, Markdown, text and images. PDFs also convert to Word, Excel and PowerPoint. The free plan includes 3 Office conversions a day.</p>
        </details>
        <details className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Does it work offline?<span className={"text-xl leading-none text-muted transition \x67roup-open:\x72otate-45"}>+</span></summary>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted">Once a tool has loaded, your files are processed on your device without being sent anywhere. OCR downloads its language data the first time you use it.</p>
        </details>
      </div>
    </section>
  );
}

function ImportedFooter() {
  const [footerLanguageOpen, setFooterLanguageOpen] = useState(false);
  const footerLanguageButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !footerLanguageOpen) return;
      setFooterLanguageOpen(false);
      footerLanguageButtonRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [footerLanguageOpen]);

  return (
    <footer className={"relative isolate mt-20 overflow-hidden \x62order-t \x62order-line/\x370 bg-white"} data-site-footer="true">
      <span className={"absolute \x2dstart-56 top-40 -z-10 h-[26rem] w-[18rem] rounded-full \x62g-[\x72adial-gradient(\x63losest-side,#\x66de4e8,#\x66deef1_70%,\x74ransparent)]"} aria-hidden="true" />
      <svg className={"absolute \x69nset-x-0 bottom-0 -z-10 h-40 w-full"} aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path d="M0 70 C 240 20, 420 120, 720 90 S 1200 30, 1440 70 L1440 220 L0 220 Z" fill="#fdf0f2" />
        <path d="M0 130 C 300 80, 520 170, 820 140 S 1250 100, 1440 140 L1440 220 L0 220 Z" fill="#fce6ea" opacity="0.75" />
      </svg>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 pb-10 pt-16 md:grid-cols-3 lg:grid-cols-[1.7fr_repeat(6,1fr)]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <div className="relative inline-block">
            <svg className={"pointer-events-none \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 absolute \x2dstart-1.\x35 top-0.5 \x72tl:\x2dscale-x-100"} aria-hidden="true" viewBox="-24 -24 48 48" width="46" height="46">
              <path d="M-7.96 0.84 L-16.91 1.78 M-6.93 -4.00 L-18.19 -10.50 M-3.25 -7.31 L-6.91 -15.53" stroke="#e8495c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            </svg>
            <span className={"block \x73cale-[\x31.\x345] \x6frigin-left \x72tl:\x6frigin-right"}>
              <span className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="var(--color-brand, #d62839)" />
                  <path d="M7 3.5h12.5L25 9v19.5H7z" fill="#ffffff" />
                  <path d="M19.5 3.5V9H25z" fill="#f4bfc6" />
                  <path d="M8.34 15.8L10.47 13.67 13.82 13.67 15.96 15.8 8.34 18.86z" fill="#f27888" />
                  <path d="M8.34 18.86L15.96 15.8 15.96 26.48z" fill="#e94b5c" />
                  <path d="M23.58 15.8L21.45 13.67 18.09 13.67 15.96 15.8 23.58 18.86z" fill="#d62839" />
                  <path d="M23.58 18.86L15.96 15.8 15.96 26.48z" fill="#a8172b" />
                </svg>
                <span className="inline-block whitespace-nowrap font-display leading-none tracking-[-0.03em] text-ink text-[20px]">
                  <span className={"\x61lign-[\x30.\x312em] text-[0.72em] font-bold tracking-[0.02em] text-brand"}>PDF</span>
                  <span className="font-extrabold">k<span className="relative inline-block"><span className="inline-block leading-none [clip-path:inset(0.46em_0_0_0)]">i</span><svg className={"absolute -top-[0.04em] left-1/2 h-[0.42em] w-[0.42em] \x2dtranslate-x-1/\x32"} viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="heart-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#000" stopOpacity="0.08" /></linearGradient></defs><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="#f27888" /><path d="M3.5 15.5L16 10.5 16 28z" fill="#e94b5c" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="#d62839" /><path d="M28.5 15.5L16 10.5 16 28z" fill="#a8172b" /><path d="M3.5 10.5L7 7 12.5 7 16 10.5 3.5 15.5z" fill="url(#heart-light)" /><path d="M3.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /><path d="M28.5 10.5L25 7 19.5 7 16 10.5 28.5 15.5z" fill="url(#heart-light)" /><path d="M28.5 15.5L16 10.5 16 28z" fill="url(#heart-light)" /></svg></span>nd</span>
                </span>
              </span>
            </span>
          </div>
          <p className="mt-7 max-w-[22rem] font-display text-[19px] font-bold leading-snug tracking-[-0.01em]">PDF tools that run in your browser, free for everyday use.</p>
          <p className="mt-4 max-w-[21rem] text-[15px] leading-relaxed text-muted">Edit, sign, merge, compress, convert and protect PDFs right in your browser, free for everyday use. No signup, no watermark, and your files never leave your device.</p>
          <ul className={"mt-7 \x73pace-y-4"}>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span>
                <span className="block text-[15px] font-semibold">Free for everyday use</span>
                <span className="block text-[13px] text-muted">No signup required</span>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="16" r="1" />
                  <rect x="3" y="10" width="18" height="12" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              </span>
              <span>
                <span className="block text-[15px] font-semibold">Your files are private</span>
                <span className="block text-[13px] text-muted">Processed on your device</span>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />
                </svg>
              </span>
              <span>
                <span className="block text-[15px] font-semibold">Fast &amp; easy</span>
                <span className="block text-[13px] text-muted">Get things done in seconds</span>
              </span>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(242, 84, 95), rgb(214, 40, 57))", color: "rgb(255, 255, 255)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg></span>Edit &amp; sign</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/edit-pdf">Edit PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/delete-text-from-pdf">Delete text from PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/replace-text-in-pdf">Replace text in PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/change-font-in-pdf">Change font in PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/pdf-viewer">PDF Viewer</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/read-pdf-aloud">Read PDF Aloud</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/sign-pdf">Sign PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/signature-generator">Signature Generator</a>
            </li>
            <li className="pt-1">
              <a className={"inline-flex items-center gap-1 font-semibold \x74ext-ink/\x380 transition hover:text-ink"} href="/pdf-tools#edit">All 27{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(255, 162, 77), rgb(240, 123, 26))", color: "rgb(255, 255, 255)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg></span>Organize</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/merge-pdf">Merge PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/split-pdf">Split PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/organize-pdf">Organize PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/add-blank-page-to-pdf">Add blank page</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/insert-pages-into-pdf">Insert pages</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/duplicate-pdf-pages">Duplicate pages</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/rotate-pdf">Rotate PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/mirror-pdf">Mirror PDF</a>
            </li>
            <li className="pt-1">
              <a className={"inline-flex items-center gap-1 font-semibold \x74ext-ink/\x380 transition hover:text-ink"} href="/pdf-tools#organize">All 18{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(201, 242, 236), rgb(166, 230, 220))", color: "rgb(14, 143, 126)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg></span>Optimize</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/compress-pdf">Compress PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/grayscale-pdf">Grayscale PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/invert-pdf">Invert PDF Colors</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/flatten-pdf">Flatten PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/repair-pdf">Repair PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/remove-blank-pages">Remove blank pages</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/edit-pdf-metadata">Edit metadata</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/pdf-word-count">PDF Word Count</a>
            </li>
            <li className="pt-1">
              <a className={"inline-flex items-center gap-1 font-semibold \x74ext-ink/\x380 transition hover:text-ink"} href="/pdf-tools#optimize">All 9{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(227, 220, 255), rgb(207, 195, 255))", color: "rgb(109, 63, 224)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" /><path d="M16 16h5v5" /></svg></span>Convert</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/word-to-pdf">Word to PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/powerpoint-to-pdf">PowerPoint to PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/pdf-to-word">PDF to Word</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/arabic-pdf-to-word">Arabic PDF to Word</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/jpg-to-pdf">JPG to PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/pdf-to-jpg">PDF to JPG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/excel-to-pdf">Excel to PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/pdf-to-excel">PDF to Excel</a>
            </li>
            <li className="pt-1">
              <a className={"inline-flex items-center gap-1 font-semibold \x74ext-ink/\x380 transition hover:text-ink"} href="/pdf-tools#convert">All 56{" "}<svg className={"lucide-arrow-right \x72tl:\x2dscale-x-100"} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(221, 233, 255), rgb(199, 219, 255))", color: "rgb(47, 111, 229)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg></span>Security</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/protect-pdf">Protect PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/unlock-pdf">Unlock PDF</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/remove-pdf-metadata">Remove metadata</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5 flex items-center gap-2.5 whitespace-nowrap font-sans text-[16px] font-bold tracking-[-0.015em]"><span className={"flex h-8 w-8 items-center justify-center rounded-lg \x73hadow-sm"} style={{ background: "linear-gradient(160deg, rgb(251, 213, 243), rgb(243, 180, 230))", color: "rgb(163, 22, 143)" }}><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg></span>Image tools</p>
          <ul className={"\x73pace-y-2.\x35 text-[14px]"}>
            <li>
              <a className="text-muted transition hover:text-ink" href="/compress-image">Compress Image</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/heic-to-jpg">HEIC to JPG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/png-to-jpg">PNG to JPG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/webp-to-jpg">WebP to JPG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/webp-to-png">WebP to PNG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/avif-to-jpg">AVIF to JPG</a>
            </li>
            <li>
              <a className="text-muted transition hover:text-ink" href="/jpg-to-png">JPG to PNG</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className={"\x73pace-y-4 \x62order-t \x62order-line pt-8 pb-2"}>
          <div className={"flex flex-col gap-1.5 text-[13.5px] \x6dd:\x66lex-row md:gap-5"}>
            <p className={"shrink-0 font-sans font-semibold tracking-[-0.015em] \x74ext-ink/\x380 md:w-56"}>Convert to PDF</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1.5 leading-relaxed text-muted">
              <a className="transition hover:text-ink" href="/word-to-pdf">Word to PDF</a>
              <a className="transition hover:text-ink" href="/powerpoint-to-pdf">PowerPoint to PDF</a>
              <a className="transition hover:text-ink" href="/jpg-to-pdf">JPG to PDF</a>
              <a className="transition hover:text-ink" href="/excel-to-pdf">Excel to PDF</a>
              <a className="transition hover:text-ink" href="/png-to-pdf">PNG to PDF</a>
              <a className="transition hover:text-ink" href="/heic-to-pdf">HEIC to PDF</a>
              <a className="transition hover:text-ink" href="/scan-to-pdf">Scan to PDF</a>
              <a className="transition hover:text-ink" href="/text-to-pdf">Text to PDF</a>
              <a className="transition hover:text-ink" href="/html-to-pdf">HTML to PDF</a>
              <a className="transition hover:text-ink" href="/webp-to-pdf">WebP to PDF</a>
              <a className="transition hover:text-ink" href="/tiff-to-pdf">TIFF to PDF</a>
              <a className="transition hover:text-ink" href="/markdown-to-pdf">Markdown to PDF</a>
              <a className="transition hover:text-ink" href="/epub-to-pdf">EPUB to PDF</a>
              <a className="transition hover:text-ink" href="/gif-to-pdf">GIF to PDF</a>
              <a className="transition hover:text-ink" href="/bmp-to-pdf">BMP to PDF</a>
              <a className="transition hover:text-ink" href="/svg-to-pdf">SVG to PDF</a>
              <a className="transition hover:text-ink" href="/cbz-to-pdf">CBZ to PDF</a>
              <a className="transition hover:text-ink" href="/zip-to-pdf">ZIP to PDF</a>
              <a className="transition hover:text-ink" href="/csv-to-pdf">CSV to PDF</a>
              <a className="transition hover:text-ink" href="/json-to-pdf">JSON to PDF</a>
              <a className="transition hover:text-ink" href="/xml-to-pdf">XML to PDF</a>
              <a className="transition hover:text-ink" href="/eml-to-pdf">EML to PDF</a>
              <a className="transition hover:text-ink" href="/msg-to-pdf">MSG to PDF</a>
              <a className="transition hover:text-ink" href="/mobi-to-pdf">MOBI to PDF</a>
              <a className="transition hover:text-ink" href="/pages-to-pdf">Pages to PDF</a>
              <a className="transition hover:text-ink" href="/keynote-to-pdf">Keynote to PDF</a>
              <a className="transition hover:text-ink" href="/numbers-to-pdf">Numbers to PDF</a>
              <a className="transition hover:text-ink" href="/odt-to-pdf">ODT to PDF</a>
              <a className="transition hover:text-ink" href="/rtf-to-pdf">RTF to PDF</a>
              <a className="transition hover:text-ink" href="/xps-to-pdf">XPS to PDF</a>
              <a className="transition hover:text-ink" href="/djvu-to-pdf">DjVu to PDF</a>
            </p>
          </div>
          <div className={"flex flex-col gap-1.5 text-[13.5px] \x6dd:\x66lex-row md:gap-5"}>
            <p className={"shrink-0 font-sans font-semibold tracking-[-0.015em] \x74ext-ink/\x380 md:w-56"}>Convert from PDF</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1.5 leading-relaxed text-muted">
              <a className="transition hover:text-ink" href="/pdf-to-word">PDF to Word</a>
              <a className="transition hover:text-ink" href="/arabic-pdf-to-word">Arabic PDF to Word</a>
              <a className="transition hover:text-ink" href="/pdf-to-jpg">PDF to JPG</a>
              <a className="transition hover:text-ink" href="/pdf-to-excel">PDF to Excel</a>
              <a className="transition hover:text-ink" href="/extract-tables-pdf">Extract tables</a>
              <a className="transition hover:text-ink" href="/bank-statement-to-excel">Bank statement to Excel</a>
              <a className="transition hover:text-ink" href="/pdf-to-pptx">PDF to PowerPoint</a>
              <a className="transition hover:text-ink" href="/pdf-to-png">PDF to PNG</a>
              <a className="transition hover:text-ink" href="/pdf-to-text">PDF to Text</a>
              <a className="transition hover:text-ink" href="/extract-images">Extract images</a>
              <a className="transition hover:text-ink" href="/pdf-to-webp">PDF to WebP</a>
              <a className="transition hover:text-ink" href="/pdf-to-epub">PDF to EPUB</a>
              <a className="transition hover:text-ink" href="/pdf-to-pdfa">PDF to PDF/A</a>
              <a className="transition hover:text-ink" href="/pdf-to-tiff">PDF to TIFF</a>
              <a className="transition hover:text-ink" href="/pdf-to-cbz">PDF to CBZ</a>
              <a className="transition hover:text-ink" href="/pdf-to-svg">PDF to SVG</a>
              <a className="transition hover:text-ink" href="/pdf-to-csv">PDF to CSV</a>
              <a className="transition hover:text-ink" href="/pdf-to-html">PDF to HTML</a>
              <a className="transition hover:text-ink" href="/pdf-to-markdown">PDF to Markdown</a>
              <a className="transition hover:text-ink" href="/pdf-to-json">PDF to JSON</a>
              <a className="transition hover:text-ink" href="/pdf-to-xml">PDF to XML</a>
              <a className="transition hover:text-ink" href="/pdf-to-mobi">PDF to MOBI</a>
              <a className="transition hover:text-ink" href="/pdf-to-azw3">PDF to AZW3</a>
            </p>
          </div>
          <div className={"flex flex-col gap-1.5 text-[13.5px] \x6dd:\x66lex-row md:gap-5"}>
            <p className={"shrink-0 font-sans font-semibold tracking-[-0.015em] \x74ext-ink/\x380 md:w-56"}>Image converters and OCR</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1.5 leading-relaxed text-muted">
              <a className="transition hover:text-ink" href="/ocr-pdf">OCR PDF</a>
              <a className="transition hover:text-ink" href="/image-to-text">Image to Text</a>
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className={"mt-6 \x62order-t \x62order-line py-7"}>
          <div className={"flex flex-col gap-5 \x6dd:\x66lex-row \x6dd:\x69tems-center \x6dd:\x6austify-between"}>
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium" aria-label="Legal">
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/about">About</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/pricing">Pricing</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/contact">Contact</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/help">Help</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/guides">Guides</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/vs">Compare</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/developers">Developers</a>
              <span className={"hidden h-4 w-px bg-line \x73m:\x62lock"} aria-hidden="true" />
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/privacy">Privacy</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/terms">Terms</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/cookies">Cookies</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/security">Security and privacy</a>
              <a className={"\x74ext-ink/\x375 hover:text-ink"} href="/refunds">Refunds</a>
            </nav>
            <div className="flex shrink-0 gap-2.5">
              <a className={"flex h-10 w-10 items-center justify-center rounded-xl bg-canvas \x74ext-ink/\x380 \x72ing-1 \x72ing-line transition hover:text-ink"} aria-label="X (Twitter)" href="https://x.com/PDFkind" rel="noopener noreferrer me" target="_blank">
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
                </svg>
              </a>
              <a className={"flex h-10 w-10 items-center justify-center rounded-xl bg-canvas \x74ext-ink/\x380 \x72ing-1 \x72ing-line transition hover:text-ink"} aria-label="YouTube" href="https://www.youtube.com/@PDFkind" rel="noopener noreferrer me" target="_blank">
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
                </svg>
              </a>
              <a className={"flex h-10 w-10 items-center justify-center rounded-xl bg-canvas \x74ext-ink/\x380 \x72ing-1 \x72ing-line transition hover:text-ink"} aria-label="LinkedIn" href="https://www.linkedin.com/company/pdfkind" rel="noopener noreferrer me" target="_blank">
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" />
                </svg>
              </a>
            </div>
          </div>
          <div className={"mt-6 flex flex-col-reverse gap-4 \x62order-t \x62order-line/\x370 pt-6 \x6dd:\x66lex-row \x6dd:\x69tems-center \x6dd:\x6austify-between"}>
            <div className={"\x73pace-y-1 text-[13px] text-muted"}>
              <p>© 2026 PDFkind. All rights reserved.</p>
              <p>Business inquiries: <a className={"underline \x75nderline-offset-2 hover:text-ink"} href="mailto:contact@pdfkind.com">contact@pdfkind.com</a></p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <button className={"flex items-center gap-1.5 rounded-xl transition \x62order \x62order-line bg-white px-3.5 py-2 text-[14px] font-medium \x74ext-ink/\x380 \x68over:\x62order-ink/\x320 hover:text-ink"} type="button" ref={footerLanguageButtonRef} onClick={() => setFooterLanguageOpen((open) => !open)} aria-expanded={footerLanguageOpen} aria-haspopup="true" aria-controls="footer-language-menu" aria-label="Language">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                  <span>English</span>
                  <svg className="transition" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              <div
                id="footer-language-menu"
                className={`absolute bottom-full end-0 z-50 mb-2 w-[min(23rem,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-2 shadow-xl max-sm:fixed max-sm:inset-x-4 max-sm:bottom-4 max-sm:top-auto max-sm:mb-0 max-sm:w-auto ${footerLanguageOpen ? "block" : "hidden"}`}
                role="region"
                aria-label="Footer language options"
              >
                <p className="px-2.5 pb-1.5 pt-1 text-[13px] font-semibold text-muted">Language</p>
                <ul className="grid grid-cols-2 gap-1">
                  {importedLanguageOptions.map((language) => (
                    <li key={language.href}>
                      <a
                        href={language.href}
                        aria-current={language.current ? "page" : undefined}
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 transition hover:bg-canvas ${language.current ? "bg-brand-tint" : ""}`}
                      >
                        <span className="min-w-0 flex-1">
                        <span className={`block truncate text-[15px] leading-tight ${language.current ? "font-semibold text-brand-deep" : "font-medium text-ink"}`}>{language.label}</span>
                        {language.name ? <span className="mt-0.5 block truncate text-[12px] text-muted">{language.name}</span> : null}
                      </span>
                      {language.current ? (
                        <svg className="shrink-0 text-brand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                              <path d="m5 12 4 4L19 6" />
                            </svg>
                      ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-24" />
      </div>
    </footer>
  );
}
