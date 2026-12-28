export const copiedPages = [
  {
    title: "Home",
    href: "/",
    description: "Browse PDFkind’s free PDF tools, guides, and tips.",
    keywords: "home free pdf tools landing page",
  },
  {
    title: "PDF Tools",
    href: "/pdf-tools",
    description: "Browse the PDF tools directory by category.",
    keywords: "directory all tools convert organize optimize security",
  },
  {
    title: "Edit PDF",
    href: "/edit-pdf",
    description: "Open a PDF, preview it, and download the selected file.",
    keywords: "edit editor upload preview download",
  },
  {
    title: "Delete Text from PDF",
    href: "/delete-text-from-pdf",
    description: "Find the copied page for deleting text from a PDF.",
    keywords: "delete remove text pdf",
  },
  {
    title: "Replace Text in PDF",
    href: "/replace-text-in-pdf",
    description: "Find the copied page for replacing text in a PDF.",
    keywords: "replace change text pdf",
  },
] as const;

export function searchCopiedPages(query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return copiedPages;

  return copiedPages.filter((page) =>
    `${page.title} ${page.description} ${page.keywords}`.toLowerCase().includes(normalizedQuery),
  );
}