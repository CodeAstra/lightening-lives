// The map's "Our work" data for the templates, from the module the page's scripts use
// (src/js/map/map-layers.js), so the markup and the map cannot say different things.
import { FILM_PLACES, LAYERS, LAYER_ORDER } from '../../js/map/map-layers.js';
import { STATES } from '../../js/map/india-states.js';
import { readFileSync } from 'node:fs';

// The sites themselves (content 6.1's table), so a count on the page is the data's, not typed.
const SITES = JSON.parse(readFileSync(new URL('./sites.json', import.meta.url), 'utf8'));
const STATES_WITH_SITES = new Set(SITES.map((site) => site.state).filter((state) => state !== 'Delhi'));

const name = (id) => STATES.find((state) => state.id === id).n;
// The states with a site, in the order of content 6.1's table (north to south, as the poster lists them).
const ORDER = ['DL', 'RJ', 'MP', 'JH', 'CG', 'MH', 'GJ', 'TS', 'KA', 'TN'];
const listed = ORDER.filter((id) => LAYERS.work.states[id]).map(name);

export default {
  // The layer's sentence beside the map (content file 6.2).
  sentence: LAYERS.work.sentence,
  // The end of the map's text summary for screen readers (6.2).
  summary: `Where we have worked: population and newborn screening at 15 sites in nine states and Delhi: ${listed.slice(0, -1).join(', ')} and ${listed.at(-1)}.`,
  // The states with a site, in 6.2's order: Our work's sites table names each group by its state
  // (5.11, R2).
  states: ORDER.filter((id) => LAYERS.work.states[id]).map((id) => ({ id, name: name(id) })),
  // The map's key under each layer, so that the markup a page opens on matches what the script draws
  // (src/site/_includes/map.njk).
  keys: Object.fromEntries(LAYER_ORDER.map((layer) => [layer, LAYERS[layer].key])),
  // The home opening's third credential (12 December 2026): "15 sites across 9 states and Delhi".
  reach: `${SITES.length} sites across ${STATES_WITH_SITES.size} states${SITES.some((site) => site.state === 'Delhi') ? ' and Delhi' : ''}`,
  // The states the film pins with the emblem as it comes to rest, Telangana with a note (5.1, R2).
  film: FILM_PLACES.map((place) => ({ id: place.id, name: name(place.id), note: place.note })),
};
