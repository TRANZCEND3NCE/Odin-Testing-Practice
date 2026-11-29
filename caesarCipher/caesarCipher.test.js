import caesarCipher from "./caesarCipher.js";

test("shifts lowercase letters by the given factor", () => {
  expect(caesarCipher("abc", 3)).toBe("def");
});

test("handles a shift factor of zero", () => {
	expect(caesarCipher("Hello!", 0)).toBe("Hello!");
});

test("handles a full alphabet rotation", () => {
	expect(caesarCipher("Hello!", 26)).toBe("Hello!");
});

test("handles negative shift factors beyond 26", () => {
	expect(caesarCipher("abc", -29)).toBe("xyz");
});

test("handles an empty string", () => {
	expect(caesarCipher("", 3)).toBe("");
});

test("preserves non-alphabetical characters", () => {
	expect(caesarCipher("123_!@#$%`", 3)).toBe("123_!@#$%`");
});