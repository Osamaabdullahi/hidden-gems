import { cities } from "../data";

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

const INDUSTRIES = [
  "Tourism, Agriculture, Trade",
  "Manufacturing, Technology, Finance",
  "Agriculture, Livestock, Mining",
  "Tourism, Fishing, Trade",
  "Tea and Coffee Farming, Tourism",
];

const UNIVERSITIES = [
  "University of Nairobi",
  "Kenyatta University",
  "Moi University",
  "Egerton University",
  null,
];

const seedFor = (name) =>
  name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

function buildCounty(city) {
  const seed = seedFor(city.name);
  const region = REGION_MAP[city.id] || "Central";
  const industries = INDUSTRIES[seed % INDUSTRIES.length];
  const universities = UNIVERSITIES[seed % UNIVERSITIES.length];

  return {
    id: city.id,
    name: city.name,
    country: city.country,
    image: city.image,
    region,
    rating: city.rating,
    review_count: 200 + (seed % 4000),
    population: city.population,
    average_temp: city.climate,
    timezone: city.timezone,
    languages: "English, Swahili",
    overview: `${city.description} Located at an elevation of ${city.elevation}, ${city.name} has a ${city.climate.toLowerCase()} climate and was founded in ${city.yearFounded}. Must-see highlights include ${city.highlights.join(
      ", "
    )}.`,
    best_time_to_visit: "June to October and January to March",

    // Demographics & Economy
    average_income: `KES ${((seed % 40) + 20) * 1000}/month`,
    major_industries: industries,
    cost_of_living_rent: `KES ${((seed % 20) + 8) * 1000}-${
      ((seed % 20) + 15) * 1000
    }`,
    cost_of_living_utilities: `KES ${((seed % 5) + 2) * 1000}-${
      ((seed % 5) + 4) * 1000
    }`,
    meal_cost: `KES ${((seed % 3) + 2) * 100}-${((seed % 3) + 5) * 100}`,
    transport_cost: `KES ${((seed % 4) + 2) * 500}/month`,

    // Healthcare
    hospital_name: `${city.name} County Referral Hospital`,
    hospital_type: seed % 3 === 0 ? "Private" : "Public",
    specialties: "General Medicine, Surgery, Maternity",
    health_insurance_recommendation: true,

    // Education
    universities,
    literacy_rate: 75 + (seed % 20),

    // Infrastructure
    transportation_options: "Matatu, Bus, Boda Boda, Taxi",
    utilities: "electricity: Grid power, water: Piped municipal water, internet: 4G and fiber available",

    // Safety
    safety_index: seed % 2 === 0 ? "Good" : "Moderate",
    safe_areas: city.highlights.join(", "),
    police_contact: "999",
    ambulance_contact: "999",
    county_emergency_contact: "112",
  };
}

let _counties = null;
export function getAllCounties() {
  if (!_counties) _counties = cities.map(buildCounty);
  return _counties;
}

export function queryCounties({ name }) {
  let results = getAllCounties();
  if (name) {
    const n = name.toLowerCase().trim();
    results = results.filter((c) => c.name.toLowerCase().includes(n));
  }
  return results;
}
