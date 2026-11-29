function shiftCharacter(code, shift, base) {
	const shiftedCode = ((code - base + shift) % 26 + 26) % 26 + base;

	return String.fromCharCode(shiftedCode);
}

export default function caesarCipher(string, shift) {
	return string.split("").map((char) => {
		const code = char.charCodeAt(0);

		const isUppercase = code >= 65 && code <= 90;
		const isLowercase = code >= 97 && code <= 122;

		if (!isUppercase && !isLowercase) {
			return char;
		}

		const base = isUppercase ? 65 : 97;
		return shiftCharacter(code, shift, base);
		
	}).join("");
}