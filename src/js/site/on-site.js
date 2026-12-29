// A file of the site's, by its address from the site's own root, without a slash before it. The site may stand under a place of its own (/nextgen/, scripts/two-sites.mjs),
// so its root is found from this script, which is always in assets/js/.
export const onSite = (address) => new URL(`../../${address}`, import.meta.url).pathname;
