/** Prefixes a /public path with the base path when the site is hosted in a sub-folder (GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
