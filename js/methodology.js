// Methodology popup: plain-language tabs, two drawings, every source linked. Opened by the i button and the sidebar link.

import { escapeHTML as esc } from './format.js';

// key: [label, publisher, url]
const SRC = {
  nfhl: ["FEMA National Flood Hazard Layer", "FEMA, statewide file Dec 2026", "https://www.fema.gov/flood-maps/national-flood-hazard-layer"],
  cwcb: ["Colorado Hazard Mapping (state flood maps, 6 counties)", "Colorado Water Conservation Board", "https://coloradohazardmapping.com/"],
  cwcb_draft: ["Colorado draft flood maps (6 counties, draft and subject to change)", "Colorado Water Conservation Board, Dec 2026", "https://coloradohazardmapping.com/floodHazard"],
  fema_prelim: ["FEMA preliminary flood map (Costilla County)", "FEMA, 2021", "https://hazards.fema.gov/arcgis/rest/services/PrelimPending/Prelim_NFHL/MapServer/21"],
  wrc: ["Wildfire Risk to Communities: Risk to Homes", "USDA Forest Service, 2024", "https://wildfirerisk.org/about/methods/"],
  prism: ["PRISM daily temperature", "PRISM Climate Group, Oregon State University", "https://prism.oregonstate.edu/"],
  acis: ["NOAA ACIS (how we pulled PRISM)", "NOAA Regional Climate Centers", "https://scacis.rcc-acis.org/"],
  usdm: ["U.S. Drought Monitor", "National Drought Mitigation Center, USDA, NOAA", "https://droughtmonitor.unl.edu/"],
  rma: ["Crop insurance Cause of Loss files", "USDA Risk Management Agency", "https://pubfs-rma.fpac.usda.gov/pub/Web_Data_Files/Summary_of_Business/cause_of_loss/"],
  qcew: ["Quarterly Census of Employment and Wages", "U.S. Bureau of Labor Statistics", "https://www.bls.gov/cew/"],
  snotel: ["SNOTEL snowpack", "USDA NRCS", "https://www.nrcs.usda.gov/resources/data-and-reports/snow-and-water-interactive-map"],
  openskimap: ["OpenSkiMap (ski areas)", "OpenStreetMap contributors", "https://openskimap.org/"],
  a_airport: ["Airports", "FAA", "https://adds-faa.opendata.arcgis.com/datasets/faa::airports-1/about"],
  a_bridge: ["Bridges and culverts (National Bridge Inventory)", "Federal Highway Administration", "https://www.fhwa.dot.gov/bridge/nbi.cfm"],
  a_dam: ["Dams (National Inventory of Dams)", "U.S. Army Corps of Engineers", "https://nid.sec.usace.army.mil"],
  a_shelter: ["Emergency shelters", "FEMA National Shelter System", "https://www.arcgis.com/home/item.html?id=9e731f5353f94ffba848d87d98fc064c"],
  a_fire: ["Fire and EMS stations", "USGS National Structures", "https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/Structures_Medical_Emergency_Response_v1/FeatureServer/2"],
  a_health: ["Hospitals, nursing homes and assisted living", "Colorado Dept. of Public Health and Environment", "https://data-cdphe.opendata.arcgis.com/datasets/CDPHE::cdphe-health-facilities/about"],
  a_library: ["Libraries", "Colorado Community Anchor Institutions", "https://geodata.colorado.gov/maps/70db95cc9c934bb9bf32ffa97564c6cd"],
  a_park: ["Parks and open space (ParkServe)", "Trust for Public Land", "https://www.tpl.org/park-data-downloads"],
  a_police: ["Police and sheriff stations", "USGS National Structures", "https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/Structures_Law_Enforcement_v1/FeatureServer/0"],
  a_power: ["Power plants", "U.S. Energy Information Administration", "https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/Power_Plants_in_the_US/FeatureServer/0"],
  a_housing: ["Public housing", "HUD", "https://hudgis-hud.opendata.arcgis.com/datasets/HUD::public-housing-developments/about"],
  a_school: ["Schools (K to 12)", "Colorado Dept. of Education", "https://geodata.colorado.gov/datasets/CDPHE::cdphe-cdoe-school-locations-and-district-office-locations/about"],
  a_college: ["Colleges and universities", "National Center for Education Statistics", "https://data-nces.opendata.arcgis.com/datasets/nces::postsecondary-school-locations-current/about"],
  a_waste: ["Solid waste sites", "Colorado Dept. of Public Health and Environment", "https://geodata.colorado.gov/maps/7b20ff63cbac431e8ae5a833545a5904"],
  a_superfund: ["Superfund sites", "Colorado Dept. of Public Health and Environment", "https://www.arcgis.com/home/item.html?id=36b88d5b8a6943ac92e946e2105845ca"],
  a_townhall: ["Town halls and courthouses", "USGS National Structures", "https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/Structures_Landmarks_v1/FeatureServer/2"],
  a_wastewater: ["Wastewater plants", "Colorado Dept. of Public Health and Environment", "https://www.cohealthmaps.dphe.state.co.us/arcgis/rest/services/WQCD/WQCD_SWAP_WASTEWATER_TREATEMENT_PLANTS/MapServer/0"],
  co_parcels: ["Colorado Public Parcels", "State of Colorado (OIT)", "https://geodata.colorado.gov/datasets/colorado-public-parcels/about"],
  regrid: ["Regrid", "Regrid", "https://regrid.com"],
  fpd: ["FreeParcelData", "FreeParcelData", "https://www.freeparceldata.com/"],
  landstats: ["Landstats", "Landstats", "https://www.landstats.com/"],
  census: ["2020 Census blocks and population", "U.S. Census Bureau", "https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html"],
  muni: ["Municipal boundaries", "Colorado Dept. of Local Affairs", "https://gis.dola.colorado.gov/CO_Muni/"],
  districts: ["State House and Senate districts (2021 maps)", "Colorado Independent Redistricting Commissions", "https://redistricting.colorado.gov/content/2021-final-maps"],
  openstates: ["State legislators", "Open States", "https://open.pluralpolicy.com/co/"],
  congress: ["Members of Congress", "unitedstates/congress-legislators", "https://github.com/unitedstates/congress-legislators"]
};

const link = (k) => `<a href="${SRC[k][2]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`;
const item = (k) => `<li>${link(k)} <span class="pub">${esc(SRC[k][1])}</span></li>`;
const names = (list) => (list.length === 1 ? list[0] : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`);

// Drawings: shapes in small SVGs, every word in HTML so it stays readable on a phone and to screen readers.
const cell = (kind, svg, lines, ok) => `<div class="dia-cell"><b>${kind}</b>${svg}${lines.map((l) => `<span>${l}</span>`).join('')}<span class="${ok ? 'yes' : 'no'}">${ok ? '✓ Counts' : '✗ Does not count'}</span></div>`;

// Drawing 1: half the land rule. Risk land fills `frac` of the property from the left.
// house: 'dry' = centred on the dry side; 'half' = straddling the edge, its left half under the risk colour; 'wet' = inside the risk strip.
function lot(w, frac, fill, house, shop) {
  const h = 100, edge = w * frac, hx = house === 'half' ? edge - 13 : house === 'wet' ? (edge - 26) / 2 : edge + (w - edge - 26) / 2;
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="#2b2b2b"/><rect width="${edge}" height="${h}" fill="${fill}"/>
    ${house ? `<g transform="translate(${Math.round(hx)},36)">${shop ? '<rect y="4" width="26" height="24" fill="#ddd"/><rect x="-2" y="2" width="30" height="4" fill="#ddd"/><rect x="4" y="10" width="7" height="6" fill="#555"/><rect x="15" y="10" width="7" height="6" fill="#555"/><rect x="10" y="19" width="6" height="9" fill="#555"/>' : '<rect y="10" width="26" height="18" fill="#ddd"/><path d="M-3 11 L13 0 L29 11 Z" fill="#ddd"/>'}</g>` : ''}
    ${house === 'half' || house === 'wet' ? `<rect x="${Math.round(hx) - 3}" y="36" width="${house === 'wet' ? 32 : Math.round(edge - hx) + 3}" height="28" fill="${fill}" opacity=".6"/>` : ''}
    <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#fff" stroke-width="2"/></svg>`;
}

function parcelRule(hz) {
  const [fill, land, word, safe, wet] = hz === 'flood'
    ? ['#3a7fc3', '100-Year Floodplain', 'in the floodplain', 'on dry ground', 'in the floodplain']
    : ['#f27407', 'Land at Elevated Wildfire Risk', 'at elevated risk', 'on land that is not at elevated risk', 'on land at elevated risk'];
  return `<figure class="dia" role="group" aria-label="How a property counts as at ${hz === 'flood' ? 'high flood' : 'elevated wildfire'} risk">
    <div class="dia-key"><span><i class="k-lot"></i>Parcel Boundary</span><span><i style="background: ${fill}"></i>${land}</span></div>
    <div class="dia-row">
      ${cell('Home', lot(150, 0.7, fill, 'dry'), [`70% ${word}`], true)}
      ${cell('Business', lot(130, 0.5, fill, 'half', true), [`50% ${word}`], true)}
      ${cell('Vacant land', lot(120, 0.5, fill), [`50% ${word}`], true)}
      ${cell('Farm or ranch', lot(190, 0.3, fill, 'wet'), [`30% ${word}`], false)}
    </div>
    <figcaption>Every property is measured the same way, whatever it is: homes, businesses, farms, campuses, government land and vacant lots. Half or more of the land counts. We measure land, not buildings, so a home can count when its house is ${safe}, and a farm does not count when its house is ${wet}.</figcaption></figure>`;
}

// Drawing 2: public assets. Every asset counts with risky land within 100 ft: from the point, or from the edge of a park or Superfund site.
const BAND = (c = '#3a7fc3') => `<path d="M0,104 C60,96 120,112 180,100 L180,140 L0,140 Z" fill="${c}"/>`;
const RING = (cy) => `<circle cx="90" cy="${cy}" r="44" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-dasharray="4 4" stroke-width="1.5"/><circle cx="90" cy="${cy}" r="6" fill="#fff"/>`;
const ASSET_RULE = `<figure class="dia" role="group" aria-label="How a public asset counts as at risk">
  <div class="dia-key"><span><i style="background: #3a7fc3"></i>Floodplain</span><span><i style="background: #f27407"></i>Land at Elevated Wildfire Risk</span><span><i class="k-ring"></i>100 ft Around the Asset</span></div>
  <div class="dia-row eq">
    ${cell('Fire station', `<svg viewBox="0 0 180 140" aria-hidden="true">${BAND()}${RING(76)}<line x1="90" y1="76" x2="134" y2="76" stroke="#fff"/><text x="112" y="70" text-anchor="middle">100 ft</text></svg>`, ['Risky land within 100 ft'], true)}
    ${cell('Park', `<svg viewBox="0 0 180 140" aria-hidden="true">${BAND('#f27407')}<rect x="18" y="4" width="146" height="108" rx="44" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-dasharray="4 4" stroke-width="1.5"/><path d="M62,50 L116,48 L120,66 L64,68 Z" fill="rgba(116,196,118,.35)" stroke="#74c476" stroke-width="2"/></svg>`, ['Risky land within 100 ft'], true)}
    ${cell('School', `<svg viewBox="0 0 180 140" aria-hidden="true">${BAND()}${RING(48)}</svg>`, ['Nothing within 100 ft'], false)}
  </div>
  <figcaption>Every public asset counts when risky land is within 100 ft. For parks and Superfund sites, the 100 ft starts at the edge of the site. For all others, such as schools and fire stations, it starts at a point on the map.</figcaption></figure>`;

function topics(places) {
  const counties = (src) => Object.values(places).filter((p) => p.level === 'county' && p.flood_source === src).map((p) => p.name.replace(/ County$/, '')).sort();
  const state = counties('state'), prelim = counties('prelim'), draft = counties('draft');
  const noMap = Object.values(places).filter((p) => p.level === 'county' && p.no_fema).map((p) => p.name.replace(/ County$/, '')).sort();
  const most = Object.values(places).filter((p) => p.level === 'county' && p.most_values_missing).map((p) => p.name);
  const noValue = [...new Set([...places.STATE.flood.no_value, ...places.STATE.fire.no_value])];
  return [
    ['flood', 'Flood', 'var(--flood)', [
      'A property counts as at <b>high flood risk</b> when half or more of its land is in the 100-year floodplain: land with a 1% chance of flooding in any year.',
      parcelRule('flood'),
      `We use FEMA’s digital flood maps. Where FEMA has no current digital map, we use newer Colorado state flood maps (${names(state)} counties) or FEMA’s preliminary map (${names(prelim)} County).${draft.length ? ` In ${names(draft)} counties we use the state’s draft flood maps, which are subject to change. The draft floodplain itself is not drawn on the map.` : ''}`,
      'The map also shows FEMA’s 500-year floodplain: land with a 0.2% chance of flooding in any year. FEMA has mapped it in only 44 of 64 counties, so a place with no 500-year floodplain on the map may just not be mapped yet. It is shown for context only and is not counted in any number.',
      `${noMap.length} counties have no digital FEMA flood map (${names(noMap)}), and in Garfield County FEMA’s digital map covers only the area around Silt. Gaps show as a dotted pattern, never as zero risk.`,
    ], ['nfhl', 'cwcb', 'cwcb_draft', 'fema_prelim']],
    ['fire', 'Wildfire', 'var(--fire)', [
      'The U.S. Forest Service scores how much harm a wildfire could do to a home on each piece of land. We ranked those scores across Colorado. A property counts as at <b>elevated wildfire risk</b> when half or more of its land is at Colorado’s 40th percentile or higher.',
      parcelRule('fire'),
      '<b>High (70th Percentile and Up):</b> half or more of its land is at Colorado’s 70th percentile or higher. <b>Medium (40th to 70th Percentile):</b> half or more is at the 40th or higher, but less than half is at the 70th.',
      'Levels compare Colorado places with each other. The Forest Service’s own website can rank against the whole country, so its level for a place can differ.',
    ], ['wrc']],
    ['assets', 'Public Assets', 'var(--accent)', [
      '17 kinds of public places, such as schools, hospitals, fire stations, bridges and power plants.',
      ASSET_RULE,
      'Bridges, dams and wastewater plants are built by water, so they count for flood more often than other places (45% of bridges, compared with 4% of schools).',
    ], Object.keys(SRC).filter((k) => k.startsWith('a_'))],
    ['wx', 'Extreme Weather', 'var(--heat)', [
      'These numbers describe a place, not individual properties. All are yearly averages for 2006 to 2025.',
      '<b>Days 90°F or Hotter:</b> days when the high reached 90°F or hotter, where people live.',
      '<b>Days Above 32°F:</b> days from November to April that averaged above freezing, in snowpack areas (land 9,000 ft and higher). Counties with no land that high have no number.',
      '<b>Weeks in Severe Drought:</b> weeks when half or more of the county was in severe drought or worse.',
      'County popups also show crop insurance payouts for drought (not adjusted for inflation), and for ski counties, tourism jobs and snowpack.',
    ], ['prism', 'acis', 'usdm', 'rma', 'qcew', 'snotel', 'openskimap']],
    ['people', 'Property and People', 'var(--muted)', [
      '<b>One property file.</b> We combined every county’s parcel records into one statewide file, with one ID for each property. Each property stays with the county that assesses it, and a point inside it shows which town and districts it falls in. Every number on the map and fact sheets adds up from that one file.',
      'Counts are properties (land parcels), not buildings. Vacant land counts, and each condo unit counts as its own property.',
      `<b>Property values</b> are the market values county assessors report, from state, county and commercial parcel data. Each county’s newest year is used (mostly 2023 to 2026), so years differ by county. ${noValue.length ? `Dollar totals leave out counties with no value data (${names(noValue)}).` : 'Every county has property values.'}${most.length ? ` Most values are missing in ${names(most)}.` : ''}`,
      '<b>Property tax</b> is an estimate: each property’s taxable value times its county’s average 2025 tax rate. Actual bills vary within a county.',
      '<b>Residents</b> are an estimate: each census block’s 2020 population is split evenly across its properties, including empty lots. Use them for totals, not single properties.',
      '<b>Districts</b> add up every property inside the State House, State Senate or Congressional district. <b>Ranks</b> compare places of the same kind, such as county with county; 1 = the most properties at risk.',
    ], ['co_parcels', 'regrid', 'fpd', 'landstats', 'census', 'muni', 'districts', 'openstates', 'congress']],
  ];
}

export function methodology(places) {
  const ts = topics(places);
  const tabs = [...ts, ['src', 'All Sources', 'var(--fg)']];
  const para = (p) => (p.startsWith('<figure') ? p : `<p>${p}</p>`);
  const panel = ([id, , c, paras, keys], i) => `<section class="m-panel" id="mp-${id}" role="tabpanel" aria-labelledby="mtab-${id}" style="--c: ${c}"${i ? ' hidden' : ''}>
    ${id === 'src' ? ts.map(([, name, , , k]) => `<h4>${name}</h4><ul>${k.map(item).join('')}</ul>`).join('')
    : paras.map(para).join('') + `<p class="m-src">Sources: ${keys.map(link).join(' · ')}</p>`}</section>`;
  return `<h2>Methodology</h2>
    <p class="m-lede">How we count what’s on this map, in plain terms.</p>
    <div class="m-tabs" role="tablist">${tabs.map(([id, name, c], i) => `<button type="button" role="tab" id="mtab-${id}" aria-controls="mp-${id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" style="--c: ${c}">${name}</button>`).join('')}</div>
    ${tabs.map(panel).join('')}`;
}

// Tabs: click or arrow keys.
export function bindMethodology(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const pick = (t) => {
    tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; root.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on; });
    t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j !== undefined) { e.preventDefault(); pick(tabs[(j + tabs.length) % tabs.length]); }
    });
  });
}
