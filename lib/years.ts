// Years for the portal journey: written years to numbers, and travel across the CE/BCE line (there is no year 0).

/** "1666" → 1666, "about 240 BCE" → -240, "About 468 CE" → 468. */
export const toYear = (s: string) => {
  const n = Number(s.match(/\d+/)?.[0] ?? new Date().getFullYear());
  return /\bBC/i.test(s) ? -n : n;
};
/** Years travelled from `a` to `t`; there is no year 0, so 1 CE is followed by 1 BCE. */
export const yearDistance = (a: number, t: number) => (t > 0 ? a - t : a - 1 - t);
/** The year after travelling d years back from `a` towards `t`: positive is CE, negative is BCE. */
export const yearAt = (a: number, t: number, d: number) => (t > 0 || a - d >= 1 ? a - d : -(d - (a - 1)));
