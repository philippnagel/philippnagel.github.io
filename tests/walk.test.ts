import { describe, expect, test } from "bun:test";
import { bass, melody, noteHz } from "../src/audio";
import { chapters } from "../src/chapters";
import { hasGlyph } from "@philippnagel/design/font";
import { palette } from "@philippnagel/design/palette";
import {
  Arrivals,
  END,
  STATIONS,
  Walker,
  artScale,
  nearest,
  scrollOf,
  walkOf,
} from "../src/walk";
import { CANVAS_TEXT, hash } from "../src/world";

describe("stations", () => {
  test("ascend, one chapter each", () => {
    expect(chapters.length).toBe(STATIONS.length);
    for (let i = 1; i < STATIONS.length; i++)
      expect(STATIONS[i]!).toBeGreaterThan(STATIONS[i - 1]!);
  });

  test("nearest picks the closest station", () => {
    STATIONS.forEach((x, i) => expect(nearest(x)).toBe(i));
    expect(nearest(-50)).toBe(0);
    expect(nearest(END + 999)).toBe(STATIONS.length - 1);
  });
});

describe("scroll mapping", () => {
  test("round-trips and clamps", () => {
    expect(walkOf(scrollOf(480, 2), 2)).toBe(480);
    expect(walkOf(-10, 2)).toBe(0);
    expect(walkOf(1e9, 2)).toBe(END);
  });

  test("art scale is a whole number within bounds", () => {
    for (const w of [320, 390, 1280, 1920, 5000]) {
      const k = artScale(w);
      expect(Number.isInteger(k)).toBe(true);
      expect(k).toBeGreaterThanOrEqual(1);
      expect(k).toBeLessThanOrEqual(3);
    }
  });

  test("art scale is a whole number of device pixels", () => {
    for (const dpr of [1, 1.25, 1.5, 2, 3])
      for (const w of [320, 390, 1280, 1920, 5000]) {
        const dev = artScale(w, dpr) * dpr;
        expect(Math.abs(dev - Math.round(dev))).toBeLessThan(1e-9);
        expect(dev).toBeGreaterThanOrEqual(1);
      }
  });
});

describe("Walker", () => {
  test("eases toward the target and flags walking", () => {
    const w = new Walker(false);
    w.update(100, 0.016);
    expect(w.x).toBeGreaterThan(0);
    expect(w.x).toBeLessThan(100);
    expect(w.moving).toBe(true);
    expect(w.facing).toBe(1);
    for (let i = 0; i < 400; i++) w.update(100, 0.016);
    expect(w.x).toBe(100);
    expect(w.moving).toBe(false);
  });

  test("faces backwards when walking back; instant mode snaps", () => {
    const w = new Walker(true);
    w.update(50, 0.016);
    expect(w.x).toBe(50);
    w.update(10, 0.016);
    expect(w.facing).toBe(-1);
  });
});

describe("Arrivals", () => {
  test("starts a station's clock once, and again after leaving", () => {
    const a = new Arrivals(false);
    a.update(STATIONS[1]! - 400, 1, 700);
    expect(a.since(1, 1)).toBe(0);
    a.update(STATIONS[1]! - 100, 2, 700);
    a.update(STATIONS[1]!, 4, 700);
    expect(a.since(1, 5)).toBe(3);
    // still in sight: stays settled
    a.update(STATIONS[1]! + 600, 6, 700);
    expect(a.since(1, 6)).toBe(4);
    a.update(STATIONS[2]!, 7, 700);
    expect(a.since(1, 7)).toBe(0);
  });

  test("reduced motion shows every station settled", () => {
    expect(new Arrivals(true).since(3, 0)).toBeGreaterThan(10);
  });
});

describe("art", () => {
  test("font covers every canvas string", () => {
    for (const s of CANVAS_TEXT)
      for (const ch of s) expect(hasGlyph(ch)).toBe(true);
  });

  test("hash stays in [0, 1) and is deterministic", () => {
    for (let i = -50; i < 500; i++) {
      const h = hash(i);
      expect(h).toBeGreaterThanOrEqual(0);
      expect(h).toBeLessThan(1);
      expect(hash(i)).toBe(h);
    }
  });

  test("day and night palettes define the same colours", () => {
    expect(Object.keys(palette("day")).sort()).toEqual(
      Object.keys(palette("night")).sort(),
    );
  });
});

describe("audio", () => {
  test("noteHz uses concert pitch", () => {
    expect(noteHz(69)).toBe(440);
    expect(noteHz(81)).toBeCloseTo(880);
  });

  test("melody and bass loop and stay in a sane range", () => {
    for (const night of [false, true])
      for (let i = 0; i < 64; i++) {
        expect(melody(i, night)).toBe(melody(i + 32, night));
        const m = melody(i, night);
        if (m !== null) {
          expect(m).toBeGreaterThanOrEqual(60);
          expect(m).toBeLessThanOrEqual(100);
        }
        const b = bass(i, night);
        if (b !== null) expect(b).toBeLessThan(70);
      }
  });
});

describe("station art", () => {
  test("one scene per station", async () => {
    const { STATION_ART } = await import("../src/stations");
    expect(STATION_ART.length).toBe(STATIONS.length);
  });
});

describe("world life", () => {
  test("first weather block is clear, later ones are deterministic", async () => {
    const { weatherAt, strikeId } = await import("../src/weather");
    expect(weatherAt(5).kind).toBe("clear");
    expect(weatherAt(350)).toEqual(weatherAt(350));
    for (let t = 0; t < 5000; t += 37) {
      const w = weatherAt(t);
      expect(w.k).toBeGreaterThanOrEqual(0);
      expect(w.k).toBeLessThanOrEqual(1);
      if (w.kind !== "storm") expect(strikeId(t)).toBe(-1);
    }
  });

  test("hotspots resolve to the smallest part under the point", async () => {
    const { hotspotAt } = await import("../src/stations");
    expect(hotspotAt(4, 49, -38)?.name).toBe("Meter");
    expect(hotspotAt(4, 0, -30)?.name).toBe("Home");
    expect(hotspotAt(3, 300, -20)?.name).toBe("UPS");
    expect(hotspotAt(3, 20, -105)?.name).toBe("Cooling");
    expect(hotspotAt(3, 100, -40)?.name).toBe("Server hall");
    expect(hotspotAt(4, 5000, 5000)).toBeUndefined();
    expect(hotspotAt(0, 0, 0)).toBeUndefined();
  });
});
