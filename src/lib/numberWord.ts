const words = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
];

/** Capitalised English word for a count; falls back to digits past twelve. */
export function numberWord(count: number): string {
  return words[count] ?? String(count);
}
