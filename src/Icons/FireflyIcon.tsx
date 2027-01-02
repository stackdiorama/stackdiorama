import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FireflyIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Adobe Firefly Fi on the official red tile.
   Source: https://commons.wikimedia.org/wiki/File:Adobe_Firefly_CC_2026_icon.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-fireflyicon-clip0_2136_7474\"><rect width=\"168\" height=\"168\" fill=\"white\" /></clipPath></defs><path id=\"stackdiorama-fireflyicon-Vector\" d=\"M137.871 0H30.129C13.4892 0 0 13.4892 0 30.129V137.871C0 154.511 13.4892 168 30.129 168H137.871C154.511 168 168 154.511 168 137.871V30.129C168 13.4892 154.511 0 137.871 0Z\" fill=\"#EB1000\" /><path id=\"stackdiorama-fireflyicon-Vector_2\" d=\"M42.5525 44.5941H99.0745V62.9723H64.0517V76.2648H95.029V94.643H64.0517V122.037H42.5525V44.5941Z\" fill=\"white\" /><path id=\"stackdiorama-fireflyicon-Vector_3\" d=\"M106.491 61.701H126.718V122.037H106.491V61.701Z\" fill=\"white\" /><path id=\"stackdiorama-fireflyicon-Vector_4\" d=\"M120.162 50.428L127.373 52.0487C130.208 52.6875 132.176 49.2923 130.202 47.1569L125.191 41.7388C124.532 41.0231 124.265 40.0353 124.479 39.0829L126.104 31.8902C126.745 29.0628 123.34 27.099 121.2 29.0687L115.768 34.067C115.05 34.7235 114.059 34.9897 113.105 34.7768L105.894 33.156C103.059 32.5172 101.09 35.9125 103.065 38.0478L108.076 43.466C108.734 44.1817 109.001 45.1695 108.788 46.1218L107.163 53.3145C106.522 56.1419 109.926 58.1057 112.067 56.136L117.499 51.1378C118.217 50.4812 119.207 50.215 120.162 50.428Z\" fill=\"white\" />";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-fireflyicon-clip0_2136_7474\"><rect width=\"168\" height=\"168\" fill=\"white\" /></clipPath></defs><defs><mask id=\"stackdiorama-fireflyicon-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"168.0\" height=\"168.0\"><rect x=\"0.0\" y=\"0.0\" width=\"168.0\" height=\"168.0\" fill=\"#ffffff\"/><path id=\"stackdiorama-fireflyicon-Vector_2\" d=\"M42.5525 44.5941H99.0745V62.9723H64.0517V76.2648H95.029V94.643H64.0517V122.037H42.5525V44.5941Z\" fill=\"#000000\" /><path id=\"stackdiorama-fireflyicon-Vector_3\" d=\"M106.491 61.701H126.718V122.037H106.491V61.701Z\" fill=\"#000000\" /><path id=\"stackdiorama-fireflyicon-Vector_4\" d=\"M120.162 50.428L127.373 52.0487C130.208 52.6875 132.176 49.2923 130.202 47.1569L125.191 41.7388C124.532 41.0231 124.265 40.0353 124.479 39.0829L126.104 31.8902C126.745 29.0628 123.34 27.099 121.2 29.0687L115.768 34.067C115.05 34.7235 114.059 34.9897 113.105 34.7768L105.894 33.156C103.059 32.5172 101.09 35.9125 103.065 38.0478L108.076 43.466C108.734 44.1817 109.001 45.1695 108.788 46.1218L107.163 53.3145C106.522 56.1419 109.926 58.1057 112.067 56.136L117.499 51.1378C118.217 50.4812 119.207 50.215 120.162 50.428Z\" fill=\"#000000\" /></mask></defs><g mask=\"url(#stackdiorama-fireflyicon-mono-mask)\"><path id=\"stackdiorama-fireflyicon-Vector\" d=\"M137.871 0H30.129C13.4892 0 0 13.4892 0 30.129V137.871C0 154.511 13.4892 168 30.129 168H137.871C154.511 168 168 154.511 168 137.871V30.129C168 13.4892 154.511 0 137.871 0Z\" fill=\"currentColor\" /></g>";

export function FireflyIcon({ size = 24, width, height, variant = "mono", ...props }: FireflyIconProps) {
  return (
    <svg viewBox="0 0 168 168" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default FireflyIcon;
