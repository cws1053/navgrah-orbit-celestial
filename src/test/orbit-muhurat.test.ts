import { describe, expect, it } from "vitest";
import { countdownText, muhuratState } from "@/components/orbit-sky";

const windows = [
  { name: "Brahma Muhurat", good: true, from: 294, to: 342 },
  { name: "Abhijit Muhurat", good: true, from: 702, to: 747 },
  { name: "Rahu Kaal", good: false, from: 480, to: 540 },
];

describe("muhuratState", () => {
  it("names the next auspicious window due today", () => {
    const s = muhuratState(windows, 600, 390);
    expect(s.name).toBe("Abhijit Muhurat");
    expect(s.live).toBe(false);
    expect(s.secs).toBe(6120);
    expect(s.note).toBe("11:42 AM – 12:27 PM");
  });

  it("reports a window as live and counts down to its end", () => {
    const s = muhuratState(windows, 720, 390);
    expect(s.label).toBe("Happening now");
    expect(s.live).toBe(true);
    expect(s.secs).toBe(1620);
    expect(s.note).toBe("until 12:27 PM");
  });

  it("skips inauspicious windows and rolls over to tomorrow's Brahma Muhurat", () => {
    const s = muhuratState(windows, 1200, 390);
    expect(s.name).toBe("Brahma Muhurat");
    expect(s.live).toBe(false);
    expect(s.secs).toBe((1440 - 1200 + 390 - 96) * 60);
    expect(s.note).toContain("tomorrow");
  });

  it("formats the countdown text", () => {
    expect(countdownText(3661)).toBe("1h 01m 01s");
    expect(countdownText(725)).toBe("12m 05s");
    expect(countdownText(9)).toBe("9s");
  });
});
