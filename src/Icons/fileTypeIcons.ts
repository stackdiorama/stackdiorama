import { ArchiveIcon } from "./ArchiveIcon";
import { BashIcon } from "./BashIcon";
import { CIcon } from "./CIcon";
import { CPlusPlusIcon } from "./CPlusPlusIcon";
import { CSharpIcon } from "./CSharpIcon";
import { CSS3Icon } from "./CSS3Icon";
import { DotNetIcon } from "./DotNetIcon";
import { EpubIcon } from "./EpubIcon";
import { ExcelIcon } from "./ExcelIcon";
import { FileIcon } from "./FileIcon";
import { GoIcon } from "./GoIcon";
import { HTML5Icon } from "./HTML5Icon";
import { ImageIcon } from "./ImageIcon";
import { JavaIcon } from "./JavaIcon";
import { JavaScriptIcon } from "./JavaScriptIcon";
import { JpegIcon } from "./JpegIcon";
import { JsonIcon } from "./JsonIcon";
import { KotlinIcon } from "./KotlinIcon";
import { LaTeXIcon } from "./LaTeXIcon";
import { LessIcon } from "./LessIcon";
import { MarkdownIcon } from "./MarkdownIcon";
import { MidiIcon } from "./MidiIcon";
import { MusicIcon } from "./MusicIcon";
import { PdfIcon } from "./PdfIcon";
import { PHPIcon } from "./PHPIcon";
import { PowerPointIcon } from "./PowerPointIcon";
import { PythonIcon } from "./PythonIcon";
import { RIcon } from "./RIcon";
import { RubyIcon } from "./RubyIcon";
import { RustIcon } from "./RustIcon";
import { ScssIcon } from "./ScssIcon";
import { SevenZipIcon } from "./SevenZipIcon";
import { SvgIcon } from "./SvgIcon";
import { SwiftIcon } from "./SwiftIcon";
import { TypeScriptIcon } from "./TypeScriptIcon";
import { VideoIcon } from "./VideoIcon";
import { VisualBasicIcon } from "./VisualBasicIcon";
import { WordIcon } from "./WordIcon";
import { XmlIcon } from "./XmlIcon";
import { YamlIcon } from "./YamlIcon";

/**
 * Extension to icon mapping. Formats with a real logo reuse that logo,
 * languages reuse their language icon, archives share ArchiveIcon, and
 * media formats share the generic media icons. FileIcon is the single
 * generic fallback for everything else; there are no per-extension
 * generic file glyphs.
 */
export const fileTypeIcons = {
  "7z": SevenZipIcon,
  ".net": DotNetIcon,
  archive: ArchiveIcon,
  bash: BashIcon,
  bz2: ArchiveIcon,
  c: CIcon,
  "c#": CSharpIcon,
  "c++": CPlusPlusIcon,
  cpp: CPlusPlusIcon,
  cs: CSharpIcon,
  css: CSS3Icon,
  dll: FileIcon,
  doc: WordIcon,
  docx: WordIcon,
  epub: EpubIcon,
  go: GoIcon,
  golang: GoIcon,
  gz: ArchiveIcon,
  gzip: ArchiveIcon,
  htm: HTML5Icon,
  html: HTML5Icon,
  image: ImageIcon,
  java: JavaIcon,
  javascript: JavaScriptIcon,
  jpeg: JpegIcon,
  jpg: JpegIcon,
  js: JavaScriptIcon,
  json: JsonIcon,
  jsx: JavaScriptIcon,
  kt: KotlinIcon,
  kotlin: KotlinIcon,
  latex: LaTeXIcon,
  less: LessIcon,
  markdown: MarkdownIcon,
  md: MarkdownIcon,
  midi: MidiIcon,
  mp3: MusicIcon,
  mp4: VideoIcon,
  pdf: PdfIcon,
  php: PHPIcon,
  png: ImageIcon,
  ppt: PowerPointIcon,
  pptx: PowerPointIcon,
  py: PythonIcon,
  python: PythonIcon,
  r: RIcon,
  rar: ArchiveIcon,
  rb: RubyIcon,
  rs: RustIcon,
  ruby: RubyIcon,
  rust: RustIcon,
  sass: ScssIcon,
  scss: ScssIcon,
  sh: BashIcon,
  svg: SvgIcon,
  swift: SwiftIcon,
  tar: ArchiveIcon,
  tex: LaTeXIcon,
  ts: TypeScriptIcon,
  tsx: TypeScriptIcon,
  typescript: TypeScriptIcon,
  vb: VisualBasicIcon,
  wav: MusicIcon,
  xls: ExcelIcon,
  xlsx: ExcelIcon,
  xml: XmlIcon,
  xz: ArchiveIcon,
  yaml: YamlIcon,
  yml: YamlIcon,
  zip: ArchiveIcon,
} as const;

export type FileTypeIconExtension = keyof typeof fileTypeIcons;

export function fileTypeIconFor(extension: string) {
  const raw = extension.trim().toLowerCase();
  const key = (raw.startsWith(".") && raw !== ".net"
    ? raw.slice(1)
    : raw) as FileTypeIconExtension;
  return fileTypeIcons[key] ?? FileIcon;
}
