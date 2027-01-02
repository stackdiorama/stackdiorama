# Third-party notices and trademark disclaimer

Stackdiorama code is licensed under the MIT license in `LICENSE`. That
license covers the component code only. It does not grant any right in
third-party names, logos, or brand artwork that some icon components
reproduce so applications can refer to the corresponding products and
services.

## Trademarks

All product names, company names, logos, and brand marks shown by the
icon components are trademarks or registered trademarks of their
respective owners. Stackdio and Stackdiorama are not affiliated with,
endorsed by, or sponsored by those owners, and no endorsement is
implied by including a mark in this catalogue.

Use a brand icon only to refer to that brand, product, or service, in
line with the owner's trademark and brand guidelines. Do not use a
brand icon as your own logo, in a way that suggests endorsement, or in
a modified form the owner does not allow. The `mono` variant recolors a
mark to `currentColor` for interface use; that recoloring is a
technical convenience, not a claim that the owner permits recolored
use. When in doubt, ask the trademark owner.

## Artwork sources

Brand artwork in this package comes from genuine references, recorded
per icon in the source comment of each icon file where one exists:

- Official project or company artwork, redrawn or converted to inline
  SVG paths.
- Wikimedia Commons / Wikipedia logo files, inspected as SVG paths and
  optimized only. Many such files are public domain as simple shapes or
  text, but the underlying mark remains its owner's trademark.
- Simple Icons paths for single-color brand marks. Simple Icons
  releases its path data under CC0 1.0, which waives copyright in the
  path data only; CC0 does not waive or license any trademark right in
  the depicted mark, and Simple Icons itself directs users to each
  brand's own guidelines.
- The owner's own Stackdio, Flaz, and Pentagonal artwork.
- Generic interface, weather, file-type, and resolution icons drawn for
  this library. Resolution marks are plain standard text (for example
  HD, 4K, HDR10+) with no invented badge or frame; Dolby Atmos and
  Dolby Vision reproduce the Dolby marks and stay subject to Dolby's
  trademark terms.

No generic icon set was copied wholesale. In particular, generic glyphs
are drawn for this library and are not Heroicons or any other set's
artwork renamed.

## Per-icon source and license audit

Every icon must be auditable one row at a time before it ships. Keep a
record with these fields, in the icon file's source comment or in an
audit table maintained with the catalogue:

| Field | Meaning |
| --- | --- |
| Icon | Component name, for example `GoogleIcon` |
| Mark owner | Company or project that owns the mark, or `none (generic)` |
| Source | Exact origin: official site or repository, Wikimedia Commons file name, Simple Icons slug, owner-supplied file, or `drawn for this library` |
| Source URL or file | Link or path a reviewer can open to compare artwork |
| Artwork license | License of the source file itself, for example CC0 1.0, public domain, MIT, or owner-supplied |
| Trademark note | Owner guideline link or restriction that limits use, recoloring, or modification |
| Variants checked | `original` in real brand colors, `mono` in one `currentColor` with open counters and gaps, both visible on light and dark backgrounds |
| Optical check | Rendered size beside neighbouring icons, aspect ratio preserved, nothing clipped or squeezed |
| Reviewer and date | Who compared it against the reference, and when |

Rules for new or changed icons:

1. Record the source before merging; an icon with no recorded source is
   not ready.
2. A CC0 or public-domain source file never by itself clears trademark
   use. Note the owner's terms separately.
3. Do not mass-copy a third-party catalogue. Add marks one at a time,
   each checked against its official reference.
4. If a mark's owner prohibits the intended use, remove the icon
   instead of restyling around the prohibition.
5. Re-audit on owner request and when a brand changes its mark.

## Removal requests

Trademark owners who want a mark corrected or removed can open an issue
in the Stackdiorama repository; the icon will be fixed or removed in
the next release.
