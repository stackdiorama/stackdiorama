function luminance(value: string): number | null {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (hex) {
    const raw = hex[1].length === 3 ? hex[1].split("").map((c) => c + c).join("") : hex[1];
    const n = parseInt(raw, 16);
    return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  }
  const rgb = /^rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(value.trim());
  if (rgb) return (0.2126 * +rgb[1] + 0.7152 * +rgb[2] + 0.0722 * +rgb[3]) / 255;
  if (/^white$/i.test(value.trim())) return 1;
  if (/^black$/i.test(value.trim())) return 0;
  return null;
}

/** Mask grey for one artwork color: white and near-white details become
 * black in the mask, so they knock out to a real transparent gap on any
 * background (never painted surface white); darker brand colors keep a
 * brighter grey than lighter ones, preserving segment separation. */
function maskPaint(value: string): string {
  const lum = luminance(value);
  if (lum !== null && lum > 0.82) return "#000000";
  const factor = lum === null ? 0.9 : Math.max(0.55, Math.min(1, 1.02 - lum * 0.6));
  const grey = Math.round(factor * 255).toString(16).padStart(2, "0");
  return `#${grey}${grey}${grey}`;
}

/** Mono logo: one currentColor rect seen through a luminance mask built
 * from the original artwork, so counters and white details stay open in
 * light and dark mode. Class-based fills from embedded <style> and
 * gradient fills are resolved before those blocks are dropped, so they
 * do not fall back to default black. The mask id is a hash of the
 * artwork, so different icons on one page never share a mask. */
export function paymentMono(artwork: string): string {
  const classFill = new Map<string, string>();
  for (const style of artwork.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    for (const rule of style[1].matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const fill = /(?:^|;)\s*fill\s*:\s*([^;]+)/.exec(rule[2]);
      if (!fill) continue;
      for (const selector of rule[1].split(",")) {
        const cls = /^\.([\w-]+)$/.exec(selector.trim());
        if (cls) classFill.set(cls[1], fill[1].trim());
      }
    }
  }
  const gradientFill = new Map<string, string>();
  for (const gradient of artwork.matchAll(/<(?:linearGradient|radialGradient)[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/(?:linearGradient|radialGradient)>/gi)) {
    const stop = /stop-color\s*[:=]\s*"?([^";]+)/i.exec(gradient[2]);
    if (stop) gradientFill.set(gradient[1], stop[1].trim());
  }
  const resolve = (value: string): string => {
    const url = /^url\(#([^)]+)\)$/.exec(value.trim());
    return url ? gradientFill.get(url[1]) ?? value : value;
  };
  let html = artwork.replace(/\bclass="([^"]*)"/g, (match, classes: string) => {
    for (const cls of classes.split(/\s+/)) {
      const value = classFill.get(cls);
      if (value && value !== "none" && value !== "transparent") {
        return `fill="${value === "currentColor" ? "#ffffff" : maskPaint(resolve(value))}"`;
      }
    }
    return match;
  });
  html = html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<(linearGradient|radialGradient|title|desc)[\s\S]*?<\/\1>/gi, "")
    .replace(/\b(fill|stroke)="([^"]*)"/g, (match, attr: string, value: string) => {
      if (value === "none" || value === "transparent") return match;
      if (value === "currentColor") return `${attr}="#ffffff"`;
      if (value.startsWith("var(")) return `${attr}="#000000"`;
      return `${attr}="${maskPaint(resolve(value))}"`;
    })
    .replace(/\b(fill|stroke):([^;}"]+)/g, (match, attr: string, value: string) => {
      const v = value.trim();
      if (v === "none" || v === "transparent") return match;
      if (v === "currentColor") return `${attr}:#ffffff`;
      if (v.startsWith("var(")) return `${attr}:#000000`;
      return `${attr}:${maskPaint(resolve(v))}`;
    });
  let hash = 5381;
  for (let i = 0; i < artwork.length; i += 1) {
    hash = ((hash << 5) + hash + artwork.charCodeAt(i)) >>> 0;
  }
  const id = `stackdiorama-mono-${hash.toString(36)}`;
  return `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-100000" y="-100000" width="200000" height="200000"><g fill="#ffffff">${html}</g></mask></defs><rect x="-100000" y="-100000" width="200000" height="200000" fill="currentColor" mask="url(#${id})"/>`;
}
