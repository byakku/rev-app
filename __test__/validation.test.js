import { isValidDateOfBirth, isValidUsername } from "../src/validation.js";
import { jest } from "@jest/globals";

describe("Validation Functions", () => {
  test("should validate username with only letters", () => {
    expect(isValidUsername("John")).toBe(true);
    expect(isValidUsername("mary")).toBe(true);
    expect(isValidUsername("John123")).toBe(false);
    expect(isValidUsername("john_doe")).toBe(false);
    expect(isValidUsername("")).toBe(false);
  });

  test("should validate date of birth format and past date", () => {
    expect(isValidDateOfBirth("1990-06-15")).toBe(true);
    expect(isValidDateOfBirth("2030-01-01")).toBe(false); // Future date
    expect(isValidDateOfBirth("90-06-15")).toBe(false); // Wrong format
    expect(isValidDateOfBirth("1990/06/15")).toBe(false); // Wrong separator
  });
});
