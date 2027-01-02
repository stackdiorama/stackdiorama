import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GitLabIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* GitLab tanuki artwork. Original Logo uses the official multi-tone
   segments clipped to the silhouette; Mono is one currentColor. */
const silhouette = "m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z";
const originalArtwork =
  `<defs><clipPath id="stackdiorama-gitlab-clip"><path d="${silhouette}" /></clipPath></defs>` +
  `<g clip-path="url(#stackdiorama-gitlab-clip)" stroke="none">` +
  `<path fill="#FC6D26" d="${silhouette}" />` +
  `<path fill="#FCA326" d="M3.7.4 7.54 7.82 1.1 9.9Z" />` +
  `<path fill="#FCA326" d="M20.3.4 16.46 7.82l6.44 2.08Z" />` +
  `<path fill="#E24329" d="M0 9.4l7.54-1.58 1.9 8.9-6.9.1Z" />` +
  `<path fill="#E24329" d="M24 9.4l-7.54-1.58-1.9 8.9 6.9.1Z" />` +
  `<path fill="#E24329" d="M9.44 16.72h5.12L12 23.6Z" />` +
  `</g>`;
const monoArtwork = `<path fill="currentColor" stroke="none" d="${silhouette}" />`;

export function GitLabIcon({ size = 24, width, height, variant = "mono", style, ...props }: GitLabIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default GitLabIcon;
