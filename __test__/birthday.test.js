import {
  calculateDaysUntilBirthday,
  isTodayBirthday,
} from "../src/birthday.js";
import { jest } from "@jest/globals";

// Mock Date for consistent testing
const mockDate = (dateString) => {
  const realDate = Date;
  global.Date = class extends Date {
    constructor(...args) {
      if (args.length === 0) {
        return new realDate(dateString);
      }
      return new realDate(...args);
    }
  };
  return realDate;
};

describe("Birthday Functions", () => {
  let originalDate;

  beforeEach(() => {
    originalDate = global.Date;
  });

  afterEach(() => {
    global.Date = originalDate;
  });

  test("should calculate days until future birthday this year", () => {
    mockDate("2024-06-01T10:00:00.000Z");

    expect(calculateDaysUntilBirthday("1990-06-15")).toBe(14);
    expect(isTodayBirthday("1990-06-15")).toBe(false);
  });

  test("should calculate days until next year when birthday has passed", () => {
    mockDate("2024-06-20T10:00:00.000Z");

    const daysUntil = calculateDaysUntilBirthday("1990-06-15");
    expect(daysUntil).toBeGreaterThan(350); // Should be ~360 days
    expect(isTodayBirthday("1990-06-15")).toBe(false);
  });
});
