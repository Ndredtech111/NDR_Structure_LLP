export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Indian mobile number: optional +91/0 prefix, 10 digits starting 6-9. */
export const isValidIndianPhone = (v: string) => {
  const d = v.replace(/[\s()-]/g, "").replace(/^(\+91|91|0)/, "");
  return /^[6-9]\d{9}$/.test(d);
};
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
