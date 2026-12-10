import { useId } from "react";

/**
 * A stylised circuit: three coloured sectors draw in, then four cars circle
 * it. Pure SVG (the drawing is a CSS animation, the cars are SMIL), so it
 * needs no JavaScript. The cars are hidden for reduced motion.
 */
export const TrackMapVisual = () => {
  const loopId = `loop-${useId().replace(/:/g, "")}`;
  const CAR_DURATION = "9.4s";

  return (
    <svg
      viewBox="0 0 460 330"
      role="img"
      aria-label="Stylised track map with three coloured sectors and four cars racing round it"
      className="h-auto w-full max-w-[460px]"
    >
      <path
        id={loopId}
        d="M60,230 C38,160 92,92 170,82 C240,72 300,40 360,92 C410,134 420,180 380,222 C340,262 250,282 190,252 C120,226 84,300 60,230"
        fill="none"
        stroke="none"
      />
      <path
        className="track-draw"
        pathLength={1}
        style={{ animationDelay: "0.1s" }}
        d="M60,230 C38,160 92,92 170,82"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        className="track-draw"
        pathLength={1}
        style={{ animationDelay: "0.7s" }}
        d="M170,82 C240,72 300,40 360,92 C410,134 420,180 380,222"
        fill="none"
        stroke="#2dd4bf"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        className="track-draw"
        pathLength={1}
        style={{ animationDelay: "1.3s" }}
        d="M380,222 C340,262 250,282 190,252 C120,226 84,300 60,230"
        fill="none"
        stroke="#f472b6"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g className="track-cars">
        {["-6s", "-4.6s", "-2.1s"].map((begin) => (
          <circle
            key={begin}
            r="10"
            fill="#141821"
            stroke="#f2f3f5"
            strokeWidth="2"
          >
            <animateMotion
              dur={CAR_DURATION}
              begin={begin}
              repeatCount="indefinite"
            >
              <mpath href={`#${loopId}`} />
            </animateMotion>
          </circle>
        ))}
        <circle r="11" fill="#9aa3ff" stroke="#141821" strokeWidth="2">
          <animateMotion dur={CAR_DURATION} begin="0s" repeatCount="indefinite">
            <mpath href={`#${loopId}`} />
          </animateMotion>
        </circle>
      </g>
      <circle cx="426" cy="26" r="4" fill="#16a34a" />
      <text
        x="410"
        y="31"
        textAnchor="end"
        fill="#a9b0be"
        fontSize="12"
        fontFamily="ui-monospace, monospace"
      >
        LIVE
      </text>
      <text
        x="20"
        y="30"
        fill="#a9b0be"
        fontSize="13"
        fontFamily="ui-monospace, monospace"
      >
        TRACK MAP
      </text>
    </svg>
  );
};
