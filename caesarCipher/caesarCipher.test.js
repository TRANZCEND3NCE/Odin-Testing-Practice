import caesarCipher from "./caesarCipher.js";

test("wraps around the end of the alphabet", () => {
	expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("shifts lowercase letters by the given factor", () => {
  expect(caesarCipher("abc", 3)).toBe("def");
});

test("handles a shift factor of zero", () => {
	expect(caesarCipher("Hello!", 0)).toBe("Hello!");
});

test("handles a full alphabet rotation", () => {
	expect(caesarCipher("Hello!", 26)).toBe("Hello!");
});

test("handles factors greater than 26", () => {
	expect(caesarCipher("abc", 29)).toBe("def");
})

test("handles negative shift factors beyond 26", () => {
	expect(caesarCipher("abc", -29)).toBe("xyz");
});

test("handles an empty string", () => {
	expect(caesarCipher("", 3)).toBe("");
});

test("handles negative shift factors", () => {
	expect(caesarCipher("abc", -3)).toBe("xyz");
});

test("preserves uppercase letters", () => {
	expect(caesarCipher("ABC", 3)).toBe("DEF");
});

test("preserves mixed capitalization", () => {
	expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("preserves spaces and punctuation", () => {
	expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("preserves numbers and underscores", () => {
	expect(caesarCipher("abc_123", 3)).toBe("def_123");
});

test("preserves non-alphabetical characters", () => {
	expect(caesarCipher("123_!@#$%`", 3)).toBe("123_!@#$%`");
});