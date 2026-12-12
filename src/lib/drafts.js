// Drafts stay off the public site. Build with NEXT_PUBLIC_SHOW_DRAFTS=1 to preview them.
// This lives in its own file because src/data/portfolio.js exports a const named `process`,
// which shadows Node's global `process` inside that file.
export const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";
