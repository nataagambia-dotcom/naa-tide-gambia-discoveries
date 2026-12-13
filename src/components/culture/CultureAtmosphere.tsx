import type { CSSProperties } from "react";

export function CultureAtmosphere() {
  return (
    <>
      <div className="ch-ambient" aria-hidden="true" />
      <div className="ch-particles" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            style={{
              "--ch-x": `${(index * 41) % 100}%`,
              "--ch-delay": `${(index % 10) * -1.7}s`,
              "--ch-duration": `${12 + (index % 7)}s`,
            } as CSSProperties}
          />
        ))}
      </div>
    </>
  );
}
