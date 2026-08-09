// This module stands in for the "separate backend API" the app was built
// against (see README.md). Since that backend isn't part of this repo, the
// app previously shipped with every fetch call pointed at
// `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/...` with no env var ever set,
// so every request resolved to "undefined/api/..." and failed silently
// behind the `loading` state — nothing ever rendered.
//
// This module synthesizes a realistic dataset from data.js and the API
// routes under app/api/** serve it locally, so the app works out of the box.

import { cities, tours, safaris, restaurants, categories } from "../data";

const CATEGORY_NAMES = categories.filter((c) => c.id).map((c) => c.name);
const SAFARI_CATEGORY = "Safari Destinations";

// Rough mapping of each county to one of Kenya's 8 regions.
const REGION_MAP = {
  nairobi: "Nairobi",
  mombasa: "Coast",
  lamu: "Coast",
  kilifi: "Coast",
  "taita-taveta": "Coast",
  tanariver: "Coast",
  Kirinyaga: "Central",
  "murang'a": "Central",
  nyeri: "Central",
  nyandarua: "Central",
  nakuru: "Rift Valley",
  eldoret: "Rift Valley",
  "uasin-gishu": "Rift Valley",
  bomet: "Rift Valley",
  kericho: "Rift Valley",
  "elgeyo-marakwet": "Rift Valley",
  nandi: "Rift Valley",
  "trans-nzoia": "Rift Valley",
  "west-pokot": "Rift Valley",
  samburu: "Rift Valley",
  bungoma: "Western",
  busia: "Western",
  vihiga: "Western",
  kisumu: "Nyanza",
  "homa-bay": "Nyanza",
  kisii: "Nyanza",
  nyamira: "Nyanza",
  siaya: "Nyanza",
  meru: "Eastern",
  embu: "Eastern",
  isiolo: "Eastern",
  "tharaka-nithi": "Eastern",
  garissa: "North Eastern",
  mandera: "North Eastern",
  marsabit: "North Eastern",
  wajir: "North Eastern",
};

const regionFor = (countyId) => REGION_MAP[countyId] || "Central";

// Deterministic "randomness" so results don't shuffle between requests.
const pick = (arr, seed) => arr[seed % arr.length];
const ratingFor = (seed) => Math.round((3.6 + (seed % 14) / 10) * 10) / 10;

const HOURS = [
  "8:00 AM - 6:00 PM",
  "7:00 AM - 7:00 PM",
  "9:00 AM - 5:00 PM",
  "24 Hours",
  "6:00 AM - 8:00 PM",
];

const FEES = ["Free entry", "KES 500", "KES 1,000", "KES 200", "KES 2,500"];
const BEST_TIMES = [
  "Early morning",
  "Late afternoon",
  "Weekday mornings",
  "Sunset",
  "Year-round",
];

const CATEGORY_BLURBS = {
  "Historical Sites": "a landmark steeped in local history and heritage",
  "Cultural Centers": "a hub celebrating local art, music and tradition",
  "Outdoor Activities and Nature Spots":
    "a scenic outdoor spot popular with hikers and nature lovers",
  "Entertainment and Leisure": "a lively spot for entertainment and leisure",
  "Food and Drink Spots": "a favorite local spot for great food and drinks",
  "Recreational and Chill Areas": "a relaxed area perfect for unwinding",
  "Unique Local Experiences": "a one-of-a-kind experience found only here",
  "Safari Destinations": "a premier wildlife and safari destination",
};

let _id = 1;
const nextId = () => _id++;

const buildEntry = ({
  name,
  category,
  county,
  description,
  image,
}) => {
  const seed = name.length + category.length + county.length;
  return {
    id: nextId(),
    name,
    category,
    county,
    region: county,
    broad_region: regionFor(
      cities.find((c) => c.name === county)?.id || county.toLowerCase()
    ),
    description,
    images: image,
    image_url: image,
    average_rating: ratingFor(seed),
    best_times_to_visit: pick(BEST_TIMES, seed),
    hours_of_operation: pick(HOURS, seed),
    admission_fees: pick(FEES, seed),
    contact_phone: `+254 7${(seed * 137) % 90 + 10}-${((seed * 913) % 900000 + 100000)}`,
    contact_email: `info@${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 20)}.co.ke`,
    contact_website: `www.${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 20)}.co.ke`,
    map_location: `(${(-1.29 + ((seed % 40) - 20) * 0.05).toFixed(
      4
    )}, ${(36.82 + ((seed % 30) - 15) * 0.05).toFixed(4)})`,
  };
};

function buildDestinations() {
  const entries = [];

  // Curated Nairobi attractions from data.js `tours`
  tours.forEach((t) =>
    entries.push(
      buildEntry({
        name: t.name,
        category: "Historical Sites",
        county: "Nairobi",
        description: t.description,
        image: t.imageUrl,
      })
    )
  );

  // Curated safari parks from data.js `safaris`
  const SAFARI_COUNTY = {
    "Masaai Mara": "Nairobi",
    "Amboseli Park": "Kajiado",
    "Nakuru National Park": "Nakuru",
    "Tsavo National Park": "Taita Taveta",
    "Samburu National Reserve": "Samburu",
    "Meru National Park": "Meru",
    "Aberdare National Park": "Nyandarua",
    "Mount Kenya National Park": "Nyeri",
    "Hell's Gate National Park": "Nakuru",
  };
  safaris.forEach((s) =>
    entries.push(
      buildEntry({
        name: s.name,
        category: SAFARI_CATEGORY,
        county: SAFARI_COUNTY[s.name] || "Nairobi",
        description: s.description,
        image: s.imageUrl,
      })
    )
  );

  // Curated restaurants from data.js `restaurants`
  restaurants.forEach((r) =>
    entries.push(
      buildEntry({
        name: r.name,
        category: "Food and Drink Spots",
        county: "Nairobi",
        description: r.description,
        image: r.imageUrl,
      })
    )
  );

  // Generate a handful of destinations per county/category so every county
  // and category combination the UI can request returns real results.
  cities.forEach((city, cityIdx) => {
    CATEGORY_NAMES.forEach((category, catIdx) => {
      const count = 1 + ((cityIdx + catIdx) % 2); // 1 or 2 per combo
      for (let i = 0; i < count; i++) {
        const seed = cityIdx * 31 + catIdx * 7 + i;
        const name = `${city.name} ${category.split(" ")[0]} Spot ${i + 1}`;
        entries.push(
          buildEntry({
            name,
            category,
            county: city.name,
            description: `Tucked away in ${city.name}, this is ${CATEGORY_BLURBS[category]}. ${city.description}`,
            image: city.image,
          })
        );
      }
    });
  });

  return entries;
}

let _destinations = null;
export function getAllDestinations() {
  if (!_destinations) _destinations = buildDestinations();
  return _destinations;
}

export function getDestinationById(id) {
  return getAllDestinations().find((d) => String(d.id) === String(id));
}

export function queryDestinations({ category, county, region, name }) {
  let results = getAllDestinations();

  if (category) {
    const c = category.toLowerCase().trim();
    results = results.filter(
      (d) =>
        d.category.toLowerCase().includes(c) ||
        c.includes(d.category.toLowerCase())
    );
  }

  if (county) {
    const c = county.toLowerCase().trim();
    results = results.filter((d) => d.county.toLowerCase().includes(c));
  }

  if (region && region.toLowerCase() !== "all" && !county) {
    const r = region.toLowerCase().trim();
    results = results.filter(
      (d) =>
        d.broad_region.toLowerCase().includes(r) ||
        d.county.toLowerCase().includes(r)
    );
  }

  if (name) {
    const n = name.toLowerCase().trim();
    results = results.filter((d) => d.name.toLowerCase().includes(n));
  }

  return results;
}

export function getImagesForPlace(place) {
  const base = getAllDestinations().find(
    (d) => d.name.toLowerCase() === String(place || "").toLowerCase()
  );
  const pool = base
    ? [base.images, ...getAllDestinations().slice(0, 5).map((d) => d.images)]
    : getAllDestinations()
        .slice(0, 6)
        .map((d) => d.images);

  return pool.slice(0, 6).map((image, idx) => ({
    id: idx + 1,
    image,
    place: place || "",
  }));
}
