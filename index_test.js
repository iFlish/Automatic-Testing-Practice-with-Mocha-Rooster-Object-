const assert = require("assert");
const Rooster = require("../index");

describe("Rooster", () => {
  describe(".announceDawn", () => {
    it("returns a rooster call", () => {
      //setup
      const expected = "Rooster.announceDawn";

      //exercise

      const actualResult = Rooster.announceDawn();

      //verify

      assert.equal(actualResult, expected);
    });
  });

  describe(".timeAtDawn", () => {
    it("returns its argument as a string", () => {
      //setup
      const input = 20;
      const expected = input.toString();

      //exercise

      const actualResult = Rooster.timeAtDawn(input);

      //verify

      assert.equal(actualResult, expected);
    });
  });

  it("throws an error if passed a number less than 0", () => {
    // setup
    const input = -1;

    // verify
    assert.throws(() => Rooster.timeAtDawn(input), RangeError);
  });

  it("throws an error if passed a number greater than 23", () => {
    // setup
    const input = 24;

    // verify
    assert.throws(() => Rooster.timeAtDawn(input), RangeError);
  });
});
