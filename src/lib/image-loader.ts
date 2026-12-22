/** Used only for the static GitHub Pages build: serves files from /public under the repository base path. */
export default function imageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
