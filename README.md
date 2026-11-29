# Odin Testing Practice

## Overview

A JavaScript testing project completed as part of The Odin Project's Full Stack JavaScript curriculum.

The purpose of this project is to practice Test-Driven Development (TDD), write reliable unit tests, improve problem-solving skills, and understand how automated testing supports code quality and maintainability.

## Technologies Used

- JavaScript (ES6+)
- Jest
- Babel
- Node.js
- npm
- Git and GitHub

## Features

### Capitalize

Capitalizes the first character of a string while preserving the remaining characters.

### Reverse String

Reverses a string while preserving capitalization, spaces, numbers, and punctuation.

### Calculator

Provides four arithmetic operations:

- Addition
- Subtraction
- Multiplication
- Division

Includes tests for negative numbers, floating-point precision, and division by zero.

### Caesar Cipher

Shifts alphabetical characters by a specified factor.

- Preserves uppercase and lowercase letters.
- Wraps around the alphabet.
- Preserves spaces, numbers, and punctuation.
- Supports positive and negative shift factors.

### Analyze Array

Analyzes an array of numbers and returns an object containing:

- Average
- Minimum
- Maximum
- Length

Handles negative numbers, decimals, duplicate values, single elements, and empty arrays without modifying the original array.

## Testing

This project follows the Red-Green-Refactor approach to Test-Driven Development:

1. Red — Write a failing test.
2. Green — Implement the functionality required to pass the test.
3. Refactor — Improve the implementation while maintaining existing functionality.

### Installation

Clone the repository:

`git clone https://github.com/TRANZCEND3NCE/Odin-Testing-Practice.git`

Navigate to the project directory:

`cd Odin-Testing-Practice`

Install the dependencies:

`npm install`

Run all tests:

`npm test`

## What I Learned

- Writing unit tests using Jest.
- Understanding the differences between Jest matchers.
- Identifying and testing edge cases.
- Applying Test-Driven Development.
- Working with JavaScript array and string methods.
- Understanding floating-point precision.
- Using helper functions and guard clauses.
- Refactoring duplicated logic.
- Separating responsibilities between functions.
- Prioritizing readability and maintainability.
- Maintaining meaningful Git commit messages.

## Project Reflection

This project strengthened my understanding of JavaScript and automated testing. The Caesar cipher was particularly challenging because it required combining mathematical logic, character codes, conditional statements, and array transformations.

Experimenting with different implementations helped me understand that shorter code is not necessarily better code. Correctness, readability, and maintainability are important considerations when developing software.

## Acknowledgments

This project was completed as part of [The Odin Project](https://www.theodinproject.com/).