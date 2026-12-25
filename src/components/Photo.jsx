import { forPhone } from "../lib/forPhone";

// A photo that downloads its smaller "-phone" file on phones. Takes everything <img> takes.
export default function Photo({ src, alt, ...img }) {
  return (
    <picture className="contents">
      {/* hidden, or a grid around the photo would give this tag a cell of its own */}
      <source media="(max-width: 639px)" srcSet={forPhone(src)} className="hidden" />
      <img src={src} alt={alt} {...img} />
    </picture>
  );
}
