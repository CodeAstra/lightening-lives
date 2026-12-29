// A script of its own (the film, the slides' objects, a page's opening, the steps), found beside this one and asked for by the same
// version (?v=, layout.njk), so that a browser never puts a new script together with one it kept from before a deploy.
export const beside = (name) => new URL(name + new URL(import.meta.url).search, import.meta.url).href;
