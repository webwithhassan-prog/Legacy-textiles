// DYE SOAKS IN
// The photo starts as undyed cloth. The first time it is seen, its colour climbs up
// from the bottom with a soft, uneven edge, the way dye wicks up cotton. It happens
// once, and waits for the photo to arrive. With reduced motion the photo is in full colour from the start.
// (Styles: "Dye soaks in" in index.css. The edge is /images/soak-mask.webp.)
import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";

export default function SoakPhoto({ src, alt, className = "", position = "", eager = false }) {
  const box = useRef(null);
  const [seen, setSeen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSeen(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const fit = `absolute inset-0 h-full w-full object-cover ${position}`;
  const loading = eager ? "eager" : "lazy";
  return (
    <div ref={box} className={`overflow-hidden bg-mist ${className}`}>
      <Photo src={src} alt="" loading={loading} decoding="async" className={`undyed ${fit}`} />
      <Photo src={src} alt={alt} onLoad={() => setLoaded(true)} loading={loading} decoding="async" className={`soak ${seen && loaded ? "soak-in" : ""} ${fit}`} />
    </div>
  );
}
