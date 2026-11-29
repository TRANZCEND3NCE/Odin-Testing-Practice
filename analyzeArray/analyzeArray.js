export default function analyzeArray(array) {
	const length = array.length;
	const min = Math.min(...array);
	const max = Math.max(...array);
	const sum = array.reduce((total, value) => total + value, 0);
	const average = sum / length;

	return {
		average,
		min,
		max,
		length
	};
}