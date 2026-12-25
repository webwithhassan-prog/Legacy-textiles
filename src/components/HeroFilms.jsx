// HERO FILMS
// Four short films of the same bench: pretreatment, dyeing, printing, finishing.
// Each plays forwards once, then the next fades in over it. Visitors can tap a
// stage name, or use the arrows, to move between them. With reduced motion nothing plays; each stage is a photo.
// On every load the film opens the site alone: see lib/useOpeningFilm.js.
// The next film downloads only once the first can play to its end, so it never slows the opening.
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { STAGES } from "../data";
import { useIsPhone, useReducedMotion } from "../lib/motion";
import { useHoldPictures, useOpeningFilm } from "../lib/useOpeningFilm";
import { IconChevron } from "./icons";

// Bare chevrons at each edge of the film: on the wall, or on phones on the stone bench,
// where there is nothing behind them but plain grey.
const ARROW =
  "group pointer-events-auto absolute bottom-3 grid h-14 w-12 place-items-center text-ink sm:bottom-auto sm:top-1/2 sm:h-16 sm:w-10 sm:-translate-y-1/2 min-[90rem]:w-14";
const CHEVRON = "h-8 w-8 transition-transform duration-300 sm:h-9 sm:w-9";
const FIT = "absolute inset-0 h-full w-full object-cover object-[20%_100%] sm:object-[100%_100%]";

export default function HeroFilms() {
  const reduced = useReducedMotion();
  const isPhone = useIsPhone();
  const navigate = useNavigate();
  const { filmStarted, filmLoaded, end: endOpening } = useOpeningFilm();
  const hold = useHoldPictures();
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [wantsPlay, setWantsPlay] = useState(() => !navigator.connection?.saveData);
  const [inView, setInView] = useState(true);
  const [firstLoaded, setFirstLoaded] = useState(false);
  const [email, setEmail] = useState("");
  const filmBox = useRef(null);
  const videos = useRef([]);

  const playing = wantsPlay && !reduced;
  const stage = STAGES[active];

  const show = (i) => {
    const video = videos.current[i];
    if (video?.readyState) video.currentTime = 0;
    if (i !== active) {
      setPrevious(active);
      setActive(i);
    }
  };

  const pick = (i) => {
    show(i);
    setWantsPlay(true);
    videos.current[i]?.play().catch(() => {});
  };

  // Rest while the hero is scrolled out of sight.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(filmBox.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videos.current[active];
    videos.current.forEach((v, i) => i !== active && v?.pause());
    if (!video) return;
    if (!playing || !inView) {
      video.pause();
      return;
    }
    video.play().catch((error) => {
      // The browser refused to autoplay (battery saver): stay on the photo until a stage is tapped.
      if (error.name === "NotAllowedError") {
        setWantsPlay(false);
        endOpening();
      }
    });
    // endOpening only sets state, so it is safe to leave out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, playing, inView, isPhone]);

  const onSubmit = (e) => {
    e.preventDefault();
    navigate("/contact#enquiry", { state: { email } });
  };

  return (
    <section className="relative overflow-hidden beside:grid beside:h-svh beside:min-h-[44rem] beside:grid-cols-[minmax(0,1fr)] beside:grid-rows-[1fr_auto]">
      <div ref={filmBox} className="hero-film relative overflow-hidden bg-mist beside:absolute beside:inset-0">
        {STAGES.map((s, i) => {
          const name = `stage-${s.slug}`;
          const wait = hold && i !== active;
          const layer = i === active ? "z-[2] film-in" : i === previous ? "z-[1]" : "invisible";
          return (
            <div key={s.slug} className={`absolute inset-0 ${layer}`} aria-hidden={i !== active}>
              <picture>
                <source media="(max-width: 639px)" srcSet={wait ? undefined : `/images/${name}-phone.webp`} />
                <img
                  src={wait ? undefined : `/images/${name}.webp`}
                  alt={`A glass flask on a stone bench with cloth hanging behind it, showing ${s.title.toLowerCase()}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={FIT}
                />
              </picture>
              {!reduced && (
                <video
                  key={isPhone ? "phone" : "wide"}
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={`/video/${name}${isPhone ? "-phone" : ""}.mp4`}
                  muted
                  playsInline
                  preload={i === active || (firstLoaded && i === (active + 1) % STAGES.length) ? "auto" : "none"}
                  onCanPlayThrough={() => {
                    setFirstLoaded(true);
                    filmLoaded();
                  }}
                  onPlaying={filmStarted}
                  onEnded={() => i === active && show((i + 1) % STAGES.length)}
                  aria-hidden="true"
                  tabIndex={-1}
                  className={FIT}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="hero-arrows pointer-events-none absolute inset-x-0 top-0 z-20">
        <div className="hero-rise relative h-full [--wait:0.24s]">
          <button
            type="button"
            aria-label="Previous stage"
            onClick={() => pick((active + STAGES.length - 1) % STAGES.length)}
            className={`${ARROW} left-1 sm:left-0 min-[90rem]:left-4`}
          >
            <IconChevron strokeWidth="1.5" className={`${CHEVRON} rotate-90 group-hover:-translate-x-1`} />
          </button>
          <button
            type="button"
            aria-label="Next stage"
            onClick={() => pick((active + 1) % STAGES.length)}
            className={`${ARROW} right-1 sm:right-0 min-[90rem]:right-4`}
          >
            <IconChevron strokeWidth="1.5" className={`${CHEVRON} -rotate-90 group-hover:translate-x-1`} />
          </button>
        </div>
      </div>

      <div className="hero-stages relative z-10 border-b border-line bg-white beside:col-start-1 beside:row-start-2">
        <div className="wrap">
          <div className="flex justify-between py-1.5 sm:grid sm:pb-0 sm:grid-cols-4 sm:gap-x-5 beside:gap-x-8" role="group" aria-label="Process stages">
            {STAGES.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                aria-pressed={i === active}
                onClick={() => pick(i)}
                className={`min-h-12 text-left text-base font-semibold transition-colors duration-500 sm:text-[1.0625rem] ${
                  i === active ? "text-ink" : "text-[#6c6f84] hover:text-ink"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          {/* phones skip this line: the same four stages follow just below */}
          <p className="hidden pb-5 sm:block">
            {stage.film}{" "}
            <Link to={`/services#${stage.slug}`} className="text-link whitespace-nowrap">
              {stage.title} chemicals
            </Link>
          </p>
        </div>
      </div>

      <div className="wrap relative z-10 py-8 beside:col-start-1 beside:row-start-1 beside:self-center beside:pt-22 beside:pb-2">
        <h1 className="hero-rise h-page beside:max-xl:text-[2.5rem] beside:max-w-[min(36rem,calc(100vw-var(--neck)))]">Textile chemistry, from raw cloth to finished fabric</h1>
        <div className="mt-5 max-w-xl beside:max-w-[min(31rem,calc(100vw-var(--flask)))]">
          <p className="hero-rise mb-6 text-lg [--wait:0.12s] beside:font-medium beside:text-ink">
            We formulate and supply the chemicals behind pretreatment, dyeing, printing and finishing, and help
            manufacturers keep colour and performance consistent.
          </p>
          <form data-contact onSubmit={onSubmit} className="hero-rise [--wait:0.24s]">
            <label htmlFor="hero-email" className="mb-2 block font-semibold text-ink">
              Need a quick quote for your next batch?
            </label>
            <div className="flex flex-wrap gap-3">
              <input
                id="hero-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="field flex-[1_1_12rem]"
              />
              <button type="submit" className="btn max-sm:w-full">
                Request a quote
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
