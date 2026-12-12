// Content that needs real facts from the site owner (client quotes, prices, project results) is written as a
// draft first. A draft has `draft: true` and "EDIT:" placeholders. It stays off the public site until both are gone.
//
// This lives in its own file because src/data/portfolio.js exports a const named `process`,
// which shadows Node's global `process` inside that file.

/** Build with NEXT_PUBLIC_SHOW_DRAFTS=1 to preview drafts locally. */
export const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

/** The entries that may appear on the public site. */
export const published = (items) => items.filter((item) => showDrafts || !item.draft);

/** Fail the build if a published entry still carries an unfinished "EDIT:" placeholder. */
export function assertFinished(label, items) {
  for (const item of items) {
    if (!item.draft && JSON.stringify(item).includes("EDIT:")) {
      throw new Error(`${label} "${item.id}" still has "EDIT:" placeholders. Fill them in with real values, or keep draft: true.`);
    }
  }
}
