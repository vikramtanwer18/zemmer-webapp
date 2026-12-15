const wholeRupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const withPaise = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formats integer paise as INR with Indian grouping: 12345600 → "₹1,23,456". */
export function formatINR(paise: number): string {
  if (!Number.isFinite(paise)) throw new Error(`formatINR: not a number (${paise})`);
  const rupees = paise / 100;
  return Number.isInteger(rupees) ? wholeRupees.format(rupees) : withPaise.format(rupees);
}

/** Plain number with Indian grouping, for counts: 123456 → "1,23,456". */
export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

/** Plan limit for display: null means unlimited. */
export function formatLimit(value: number | null, noun: string, nounPlural = `${noun}s`): string {
  if (value === null) return `Unlimited ${nounPlural}`;
  return `${formatCount(value)} ${value === 1 ? noun : nounPlural}`;
}
