export function labelFor(number) {
  if (!Number.isInteger(number)) {
    throw new Error("FizzBuzz accepts integers only");
  }

  if (number % 15 === 0) {
    return "FizzBuzz";
  }

  if (number % 3 === 0) {
    return "Fizz";
  }

  if (number % 5 === 0) {
    return "Buzz";
  }

  return String(number);
}

export function fizzBuzzUntil(limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Limit must be a positive integer");
  }

  return Array.from({ length: limit }, (_, index) => labelFor(index + 1));
}
