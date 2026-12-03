// Deterministic snowflake layout for the homepage hero.
// Values are generated from a fixed seed so the server render and the client
// hydration produce identical markup.

export type Snowflake = {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  sway: string;
  opacity: string;
  blur: string;
};

function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const COUNT = 46;

export const SNOWFLAKES: Snowflake[] = Array.from({ length: COUNT }, (_, i) => {
  const r = makeRandom(i * 7919 + 104729);
  const direction = i % 2 === 0 ? 1 : -1;

  return {
    id: i,
    left: `${(r() * 100).toFixed(2)}%`,
    size: `${(4.5 + r() * 11).toFixed(1)}px`,
    duration: `${(9 + r() * 11).toFixed(1)}s`,
    // negative delay starts every flake mid-flight, so the sky is never empty
    delay: `-${(r() * 20).toFixed(1)}s`,
    sway: `${(direction * (12 + r() * 42)).toFixed(0)}px`,
    opacity: `${(0.45 + r() * 0.5).toFixed(2)}`,
    blur: r() > 0.72 ? "1.6px" : "0px",
  };
});
