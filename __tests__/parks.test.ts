/// <reference types="jest" />
import AsyncStorage from "@react-native-async-storage/async-storage";
import { findParkAt, getParkById, getParkSpecies, PARKS } from "../data/parks";
import { getAllCatches } from "../store/catches";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

describe("parks data", () => {
  it("every park entry resolves to a catalog species, with no duplicates", () => {
    for (const park of PARKS) {
      expect(getParkSpecies(park)).toHaveLength(park.entries.length);
      expect(new Set(park.entries.map((e) => e.species_id)).size).toBe(park.entries.length);
    }
  });

  it("finds the park containing a point", () => {
    expect(findParkAt({ lat: 29.27, lon: -103.3 })?.id).toBe("big_bend"); // Chisos Basin
    expect(findParkAt({ lat: 44.46, lon: -110.83 })?.id).toBe("yellowstone"); // Old Faithful
    expect(findParkAt({ lat: 40.71, lon: -74.0 })).toBeUndefined(); // New York
  });

  it("covers only the zoo grounds for BREC's Baton Rouge Zoo", () => {
    expect(findParkAt({ lat: 30.5659938, lon: -91.1621914 })?.id).toBe("baton_rouge_zoo"); // official map pin
    expect(findParkAt({ lat: 30.55, lon: -91.18 })).toBeUndefined(); // ~2.4 km away
    expect(findParkAt({ lat: 30.45, lon: -91.19 })).toBeUndefined(); // downtown Baton Rouge
  });

  it("sends the zoo's own species list as identification candidates", async () => {
    const zoo = getParkById("baton_rouge_zoo")!;
    const identify = jest.fn().mockResolvedValue({ subject: "no_animal", species_id: null, confidence: 0, top_k: [] });
    jest.doMock("../services/identify", () => ({ ...jest.requireActual("../services/identify"), identify }));
    let identifyForPark!: typeof import("../services/catchFlow").identifyForPark;
    jest.isolateModules(() => {
      ({ identifyForPark } = require("../services/catchFlow"));
    });
    await identifyForPark({ photoUri: "x", park: zoo, takenAt: "2026-12-06T12:00:00Z" });
    const { park, candidates } = identify.mock.calls[0][0];
    expect(park).toEqual({ id: "baton_rouge_zoo", name: "BREC's Baton Rouge Zoo" });
    expect(candidates.map((c: { id: string }) => c.id)).toEqual(zoo.entries.map((e) => e.species_id));
    expect(candidates.length).toBeLessThanOrEqual(60); // proxy MAX_CANDIDATES
    jest.dontMock("../services/identify");
  });
});

describe("catch storage migration", () => {
  it("assigns pre-multi-park catches to Big Bend", async () => {
    await AsyncStorage.setItem(
      "rangervault:catches",
      JSON.stringify([
        { id: "old", species_id: "coyote", photo_uri: "x", caught_at: "2026-08-10T00:00:00Z", confidence_score: 0.8 },
        { id: "new", species_id: "elk", park_id: "yellowstone", photo_uri: "y", caught_at: "2026-09-10T00:00:00Z", confidence_score: 0.9 },
      ])
    );
    const all = await getAllCatches();
    expect(all.find((c) => c.id === "old")?.park_id).toBe("big_bend");
    expect(all.find((c) => c.id === "new")?.park_id).toBe("yellowstone");
  });
});
