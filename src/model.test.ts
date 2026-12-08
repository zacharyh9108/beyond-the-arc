import { describe, it, expect } from "vitest";
import { scenario, projectedAccuracy, arcPath } from "./model";
import shots from "./data/shots.json";
describe("expected points and distance assumptions", () => {
  it("matches the essay and break-even examples", () => {
    expect(scenario(45, 36, 40, 100)).toMatchObject({
      ev2: 0.9,
      ev3: 1.08,
      breakEven: 30,
    });
    expect(scenario(45, 30, 40, 100).ev3).toBeCloseTo(0.9, 14);
    expect(scenario(45, 100 / 3, 40, 100).ev3).toBeCloseTo(1, 14);
    expect(scenario(0, 0, 0, 1).points).toBe(0);
    expect(scenario(100, 100, 100, 100).points).toBe(300);
    expect(scenario(45, 36, 0, 100).points).toBe(90);
    expect(scenario(45, 36, 100, 100).points).toBe(108);
  });
  it("uses only the explicit penalty and bounds probabilities", () => {
    expect(projectedAccuracy(36, 26, 0)).toBe(36);
    expect(projectedAccuracy(36, 26, 1.5)).toBe(32.625);
    expect(projectedAccuracy(5, 30, 10)).toBe(0);
  });
  it("meets the sidelines for the proposed 26-foot line", () => {
    expect(arcPath(26, false)).toContain(`M 0 ${5.25 + Math.sqrt(51)}`);
    expect(arcPath(23.75, true)).toContain("M 3 0 L 3");
  });
});
describe("aggregate integrity", () => {
  it("reconciles all player, zone, distance and shot-type counts", () => {
    for (const row of [shots.league, ...shots.players]) {
      for (const group of [row.bins, row.zones, row.types]) {
        for (const field of ["makes", "attempts", "points"] as const)
          expect(group.reduce((s, r) => s + r[field], 0)).toBe(
            row.total[field],
          );
        for (const bin of group)
          expect(bin.makes).toBeLessThanOrEqual(bin.attempts);
      }
    }
    expect(shots.players.reduce((s, p) => s + p.total.attempts, 0)).toBe(
      shots.league.total.attempts,
    );
  });
});
