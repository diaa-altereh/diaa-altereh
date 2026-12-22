/** Points next/image at the sizes made by scripts/images.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return src.replace("/screens/", `/screens/w${width}/`);
}
