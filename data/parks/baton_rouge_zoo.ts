import type { Park } from "../types";

/**
 * Third park, added 2026-12-06: the first zoo. Every species here appears on
 * the zoo's own animal list. Name only: no logo or other branding.
 *
 * Sources:
 * - Animal list and facts: each species' page under https://brzoo.org/animals
 *   (e.g. https://brzoo.org/animals/reticulated-giraffe). Facts are quoted or
 *   lightly paraphrased from those pages.
 * - Exhibit names (Realm of the Tiger, Otter Pond) and the otter exhibit
 *   description: https://www.brec.org/facility/zoo (zoo is 125 acres).
 * - Center: the place pin (30.5659938, -91.1621914) of the Google Maps link
 *   on brzoo.org. Radius 0.6 km: 125 acres is roughly a 0.4 km circle, plus
 *   slack in case the pin isn't at the middle of the grounds.
 *
 * The official pages don't say which exhibit most animals live in, so those
 * hints point to the zoo map rather than guess. Safety wording is for zoo
 * visitors (glass, barriers, feeding), not wild-animal distances.
 */
export const BATON_ROUGE_ZOO: Park = {
  id: "baton_rouge_zoo",
  name: "BREC's Baton Rouge Zoo",
  state: "Louisiana",
  center: { lat: 30.566, lon: -91.162 },
  radius_km: 0.6,
  accent_color: "#4f7a4a",
  entries: [
    {
      species_id: "tiger",
      rarity: "common",
      fact_blurb:
        "The zoo has two kinds of tiger. The Sumatran is the smallest tiger subspecies, with fewer than 500 left in the wild; the Malayan tiger was only identified as its own subspecies in 2004.",
      location_hint: "Realm of the Tiger, home to both the Sumatran and Malayan tigers. Please don't tap on the glass.",
    },
    {
      species_id: "siamang",
      rarity: "common",
      fact_blurb:
        "Siamangs live high in Asia's forest canopy. Their calls sound like hooting or barking and can be heard for two miles.",
      location_hint: "Realm of the Tiger. Listen for their calls, and please don't feed the animals.",
    },
    {
      species_id: "river_otter",
      rarity: "common",
      fact_blurb:
        "The zoo's Otter Pond is built around a replica fishing cabin, with an underwater view of the otters as they swim.",
      location_hint: "The Otter Pond: try the underwater viewing area. Please don't tap on the glass.",
    },
    {
      species_id: "reticulated_giraffe",
      rarity: "common",
      fact_blurb:
        "Giraffes are about 6 feet tall at birth. An adult's heart is about the size of a basketball and pumps 16 gallons of blood a minute.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't feed the animals.",
    },
    {
      species_id: "eastern_black_rhinoceros",
      rarity: "common",
      fact_blurb:
        "In September 2009 the zoo announced the birth of Zuri, a female black rhino. In the wild, rhinos are often killed for their horns, which some believe have medicinal uses.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Stay behind the barriers.",
    },
    {
      species_id: "indian_rhinoceros",
      rarity: "common",
      fact_blurb:
        "Look for the single horn. Despite its size, the Indian rhino is fast (25 mph) and agile, and lives in Asia's swampy grasslands.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Stay behind the barriers.",
    },
    {
      species_id: "pygmy_hippopotamus",
      rarity: "uncommon",
      fact_blurb:
        "Unlike their larger cousins, pygmy hippos don't live in herds. In the wild they keep to dense, swampy African forests near rivers and streams.",
      location_hint:
        "Check the zoo map at the entrance for this exhibit; it may be resting in or under the water. Please don't tap on the glass.",
    },
    {
      species_id: "jaguar",
      rarity: "uncommon",
      fact_blurb: "Jaguars are good swimmers and sometimes catch fish, turtles and even caimans.",
      location_hint:
        "Check the zoo map at the entrance for this exhibit; jaguars often rest out of sight, so be patient. Please don't tap on the glass.",
    },
    {
      species_id: "cheetah",
      rarity: "common",
      fact_blurb: "At its top speed of 71 mph, a cheetah can run the length of a football field in less than 4 seconds.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't tap on the glass.",
    },
    {
      species_id: "plains_zebra",
      rarity: "common",
      fact_blurb: "Beneath its black-and-white coat, a zebra's skin is all black.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't feed the animals.",
    },
    {
      species_id: "red_kangaroo",
      rarity: "common",
      fact_blurb:
        "The largest living marsupial. An adult red kangaroo stands about 5 feet tall and can jump up to 29 feet forward and 6 feet high.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Stay behind the barriers.",
    },
    {
      species_id: "galapagos_tortoise",
      rarity: "common",
      fact_blurb: "An adult can weigh over 400 pounds, but a newly hatched Galapagos tortoise weighs about 3 ounces.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't feed the animals.",
    },
    {
      species_id: "bald_eagle",
      rarity: "common",
      fact_blurb: "Bald eagle nests can grow to 5 feet across and weigh several thousand pounds.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Stay behind the barriers.",
    },
    {
      species_id: "chilean_flamingo",
      rarity: "common",
      fact_blurb: "What looks like a flamingo's backward-bending knee is actually its ankle.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't feed the animals.",
    },
    {
      species_id: "white_tailed_deer",
      rarity: "common",
      fact_blurb: "White-tailed deer can run 40 mph, jump over a 9-foot fence and swim at 13 mph.",
      location_hint: "Check the zoo map at the entrance for this exhibit. Please don't feed the animals.",
    },
  ],
};
