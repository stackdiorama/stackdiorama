import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FlazIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Flaz.id logo traced from the owner's official favicon artwork. */
export function FlazIcon({ size = 24, width, height, variant = "mono", ...props }: FlazIconProps) {
  const mono = variant !== "original";
  return (
    <svg viewBox="40 105 432 300" width={width ?? (typeof size === "number" ? size * 1.44 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...safeIconProps(props)}>
      <g transform="translate(0 512) scale(0.1 -0.1)" stroke="none">
        <path fill={mono ? "currentColor" : "#fc5a0a"} fillRule="evenodd" clipRule="evenodd" d="M2635 3844 c-91 -14 -198 -39 -260 -61 -321 -116 -575 -355 -705 -664 l-32 -76 -41 9 c-79 18 -267 12 -363 -12 -384 -95 -649 -406 -689 -811 -15 -141 34 -359 111 -496 87 -155 227 -288 389 -369 148 -73 216 -86 460 -91 l210 -4 545 597 c300 328 557 602 572 610 39 20 107 17 146 -6 65 -40 91 -125 57 -191 -9 -16 -217 -248 -462 -517 l-447 -487 948 -3 c1055 -2 1024 -4 1165 65 100 50 212 159 263 258 56 109 72 175 71 295 -1 181 -63 322 -198 448 -99 93 -259 162 -375 162 l-46 0 4 111 c14 330 -111 651 -342 884 -90 90 -213 183 -225 169 -150 -169 -999 -1089 -1016 -1100 -121 -79 -283 78 -206 201 10 17 224 254 476 529 255 278 453 502 448 507 -28 28 -353 59 -458 43z m695 -914 c77 -39 120 -113 120 -205 0 -69 -25 -120 -81 -168 -105 -91 -264 -62 -336 60 -39 67 -40 158 -1 224 61 104 191 143 298 89z m-1336 -371 c51 -14 121 -80 142 -135 24 -63 15 -140 -22 -201 -84 -136 -294 -136 -378 0 -111 179 53 393 258 336z" />
        <path fill={mono ? "currentColor" : "#e7560e"} opacity={mono ? 0.22 : undefined} d="M4292 2338 c-7 -7 -12 -42 -12 -89 0 -66 -5 -86 -35 -152 -19 -42 -35 -87 -35 -100 0 -57 -260 -293 -350 -317 -24 -6 -66 -27 -93 -45 -28 -19 -73 -41 -101 -49 -28 -8 -100 -29 -161 -46 -154 -45 -306 -76 -480 -99 -33 -4 -67 -10 -75 -14 -8 -3 -136 -11 -285 -16 -370 -15 -423 -23 -471 -72 -60 -62 -107 -59 927 -59 1160 0 1063 -15 1291 203 181 175 212 659 46 748 -10 5 -24 25 -32 43 -25 61 -101 97 -134 64z M890 1481 c0 -22 94 -86 190 -129 184 -83 599 -107 663 -39 103 110 106 107 -104 108 -93 0 -192 6 -229 14 -120 25 -204 36 -335 45 -71 5 -142 12 -157 15 -22 3 -28 1 -28 -14z" />
      </g>
    </svg>
  );
}
export default FlazIcon;
