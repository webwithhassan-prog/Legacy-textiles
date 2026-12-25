// DYE SOAKS IN
// The photo starts as undyed cloth. The first time it is seen, its colour climbs up
// from the bottom with a soft, uneven edge, the way dye wicks up cotton. It happens
// once. With reduced motion the photo is in full colour from the start.
// (Styles: "Dye soaks in" in index.css. The edge is /images/soak-mask.webp.)
import { useEffect, useRef, useState } from "react";

export default function SoakPhoto({ src, alt, className = "", position = "", eager = false }) {
  const box = useRef(null);
  const [dyed, setDyed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setDyed(true);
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
      <img src={src} alt="" loading={loading} decoding="async" className={`undyed ${fit}`} />
      <img src={src} alt={alt} loading={loading} decoding="async" className={`soak ${dyed ? "soak-in" : ""} ${fit}`} />
    </div>
  );
}
