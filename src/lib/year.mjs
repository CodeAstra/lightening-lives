// The year in the footer's copyright line (1 January 2027): the build prints it (eleventy.config.mjs) and the page's script moves it on
// when the year turns (main.js, initYear). Years turn at midnight in India.
const INDIA = 5.5 * 60 * 60 * 1000;
export const yearInIndia = (now = Date.now()) => new Date(now + INDIA).getUTCFullYear();

// The printed year, or this one if it is later.
export const laterYear = (printed, now = Date.now()) => Math.max(Number(printed), yearInIndia(now));
