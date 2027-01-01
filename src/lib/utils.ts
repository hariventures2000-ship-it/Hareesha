export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
