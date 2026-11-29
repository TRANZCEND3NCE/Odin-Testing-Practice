import analyzeArray from "./analyzeArray.js";

test("returns an object containing array statistics", () => {
	expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
		average: 4,
		min: 1,
		max: 8,
		length: 6
	});
})

test("handles negative numbers", () => {
	expect(analyzeArray([-5, -2, -8])).toEqual({
		average: -5,
		min: -8,
		max: -2,
		length: 3
	});
});

test("handles a single element", () => {
	expect(analyzeArray([7])).toEqual({
		average: 7,
		min: 7,
		max: 7,
		length: 1
	});
});

test("handles duplicate numbers", () => {
	expect(analyzeArray([4, 4, 4, 4])).toEqual({
		average: 4,
		min: 4,
		max: 4,
		length: 4
	});
});

test("handles decimal numbers", () => {
	expect(analyzeArray([1.5, 2.5, 3.5])).toEqual({
		average: 2.5,
		min: 1.5,
		max: 3.5,
		length: 3
	});
});

test("handles positive numbers, negative numbers and zero", () => {
	expect(analyzeArray([-5, 0, 5])).toEqual({
		average: 0,
		min: -5,
		max: 5,
		length: 3
	});
});

test("handles an empty array", () => {
	expect(analyzeArray([])).toEqual({
		average: NaN,
		min: Infinity,
		max: -Infinity,
		length: 0
	});
});

test("does not mutate the original array", () => {
	const array = [1, 8, 3, 4, 2, 6];

	analyzeArray(array);

	expect(array).toEqual([1, 8, 3, 4, 2, 6]);
});