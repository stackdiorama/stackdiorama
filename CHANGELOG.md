# Changelog

All notable changes to Stackdiorama are documented here.
The format follows Keep a Changelog, and the project uses semantic versioning.

## [Unreleased]

### Added

- Audio events on `Player`/`FullPlayer`/`MiniPlayer`/`FloatingPlayer`:
  `onPlay`, `onPause`, `onPlaying`, `onBuffering`/`onBuffer`, `onWaiting`,
  `onCanPlay`, `onCanPlayThrough`, `onLoadedMetadata`, `onLoadedData`,
  `onDurationChange`, `onProgress`, `onError`, `onStalled`, `onSeeking`,
  `onSeeked`, `onRateChange`, and `onLoadStart`, alongside the existing
  `onEnded`, `onTimeUpdate`, `onSeek`, `onNext`, and `onPrevious`.
  Buffering shows the play-button spinner.
- `AudioBar` `src` playback with the same audio events plus
  `onPlay`/`onPause`/`onNext`/`onPrevious`; `DynamicIsland`
  `onPlay`/`onPause`/`onExpand`/`onCollapse`; `TrackList`/`TrackStyles`
  `onPause` (and `TrackList` `onSelect`); `Sidebar`
  `onCategoryToggle`/`onExpandedChange` and home/quick-link `onNavigate`;
  `Input` `onPasswordVisibilityChange`.
- `FloatingPlayer` panel controls: expand/collapse (`expanded`/
  `defaultExpanded`, `onExpand`/`onCollapse`/`onExpandedChange`), close
  (`open`/`defaultOpen`, `onClose`/`onOpenChange`), and move by grip drag or
  arrow keys (`position`/`defaultPosition`, `movable`, `onMoveStart`/
  `onMove`/`onMoveEnd`/`onPositionChange`), with `showMove`/`showExpand`/
  `showClose`, `closeIcon`/`expandIcon`/`collapseIcon`/`moveIcon` slots, and
  exported `FloatingPlayerProps`/`FloatingPlayerPosition` types.

## [1.0.0] - 2027-01-01

### Added

- Programming Language icons, per-file and tree-shakeable with
  `mono`/`original` variants: `JavaScriptIcon`, `TypeScriptIcon`,
  `PythonIcon`, `JavaIcon`, `CIcon`, `CPlusPlusIcon`, `CSharpIcon`,
  `FSharpIcon`, `GoIcon`, `RustIcon`, `PHPIcon`, `RubyIcon`, `SwiftIcon`,
  `KotlinIcon`, `DartIcon`, `ScalaIcon`, `HaskellIcon`, `ElixirIcon`,
  `ErlangIcon`, `ClojureIcon`, `OCamlIcon`, `LuaIcon`, `PerlIcon`,
  `RIcon`, `JuliaIcon`, `ObjectiveCIcon`, `BashIcon`, `PowerShellIcon`,
  `HTML5Icon`, `CSS3Icon`, `ZigIcon`, `NimIcon`, `CrystalIcon`,
  `MATLABIcon`, `SolidityIcon`, `FortranIcon`, and `ElmIcon` (for example
  `@stackdio/stackdiorama/Icons/PythonIcon`). Original Logo uses the
  official artwork and colors from Devicon; Mono recolors the complete
  artwork to one `currentColor` with luminance-based opacity so
  two-tone logos stay readable.
- Cloud Provider icons, per-file and tree-shakeable with `mono`/`original`
  variants: `AwsIcon` (alias `AmazonWebServicesIcon`), `AzureIcon`,
  `GoogleCloudIcon` (alias `GcpIcon`), `CloudflareIcon`, `VercelIcon`,
  and `NetlifyIcon` (for example `@stackdio/stackdiorama/Icons/AwsIcon`).
  Original Logo uses the official brand artwork and colors.
- Ecommerce icons, per-file and tree-shakeable with `mono`/`original`
  variants: `ShopeeIcon`, `TokopediaIcon`, `LazadaIcon`, `AmazonIcon`,
  and `EBayIcon` (for example `@stackdio/stackdiorama/Icons/ShopeeIcon`).
  Original Logo uses the official artwork: Shopee bag mark, Tokopedia
  textlogo, Lazada gradient heart and wordmark, Amazon "a" with the
  orange smile, and the four-color eBay letters.
- Database icons, per-file and tree-shakeable with `mono`/`original`
  variants: `PostgreSQLIcon`, `MySQLIcon`, `RedisIcon`, `MongoDBIcon`,
  `MariaDBIcon`, `SQLiteIcon`, `SQLServerIcon`, `OracleIcon`,
  `CassandraIcon`, `ElasticsearchIcon`, `SupabaseIcon`, `FirebaseIcon`,
  `DynamoDBIcon`, `CockroachDBIcon`, `Neo4jIcon`, `SnowflakeIcon`,
  `BigQueryIcon`, `ClickHouseIcon`, `CouchDBIcon`, and `InfluxDBIcon`
  (for example `@stackdio/stackdiorama/Icons/PostgreSQLIcon`).
- Operating System icons, per-file and tree-shakeable with
  `mono`/`original` variants: `WindowsIcon`, `MacOSIcon`, `LinuxIcon`,
  `AndroidIcon`, `IOSIcon`, `UbuntuIcon`, `DebianIcon`, `FedoraIcon`,
  and `ArchLinuxIcon` (for example
  `@stackdio/stackdiorama/Icons/WindowsIcon`).
- File Type icons, per-file and tree-shakeable with `mono`/`original`
  variants: `FilePdfIcon`, `FileDocIcon`, `FileXlsIcon`, `FilePptIcon`,
  `FileZipIcon`, `FileRarIcon`, `FileMp3Icon`, `FileWavIcon`,
  `FileMp4Icon`, `FileMovIcon`, `FilePngIcon`, `FileJpgIcon`,
  `FileGifIcon`, `FileSvgIcon`, `FileWebpIcon`, `FileTxtIcon`,
  `FileCsvIcon`, `FileJsonIcon`, `FileXmlIcon`, `FileHtmlIcon`,
  `FileCssIcon`, `FileJsIcon`, `FileTsIcon`, and `FileCodeIcon`
  (for example `@stackdio/stackdiorama/Icons/FilePdfIcon`).
- Framework icons, per-file and tree-shakeable with `mono`/`original`
  variants: `ReactIcon`, `VueIcon`, `AngularIcon`, `NextJsIcon`,
  `NuxtIcon`, `SvelteIcon`, `AstroIcon`, `RemixIcon`, `SolidIcon`,
  `EmberIcon`, `LaravelIcon`, and `DjangoIcon` (for example
  `@stackdio/stackdiorama/Icons/ReactIcon`). Original Logo uses the
  official brand artwork: React atom geometry, Vue two-tone,
  Angular gradient, and Svelte orange/white.
- `BottomNav` placement variants matching the Space: `static`
  (default in-flow bar), `floating` (fixed, inset 10px, translucent
  blur, safe-area clearance), `sticky` (sticks to the bottom of its
  scroll container), and `stacked` (fixed full-width tab bar attached
  to the bottom edge). Customizable through `offset`, `inset`,
  `maxWidth`, `zIndex`, `safeArea`, `blur`, and `showLabels`, plus the
  shared `color`/`background`/`gradient`/`radius` props.
- `MobileBottomNav`: mobile-only bottom navigation (hidden above
  1024px, the Space breakpoint), floating by default; use
  `variant="stacked"` for an attached tab bar. Import from the main
  entry or `@stackdio/stackdiorama/MobileBottomNav`.
- Browser icons, per-file and tree-shakeable with `mono`/`original`
  variants: `ChromeIcon`, `FirefoxIcon`, `SafariIcon`, `EdgeIcon`,
  `OperaIcon`, `BraveIcon`, `VivaldiIcon`, `ArcIcon`, and `TorIcon`
  (for example `@stackdio/stackdiorama/Icons/ChromeIcon`).

### Fixed

- Cloud icons redrawn: `CloudIcon`, `CloudUploadIcon`,
  `CloudDownloadIcon`, `CloudSyncIcon`, `CloudCheckIcon`, and
  `CloudOffIcon` now use a proper cloud outline with the arrow, sync,
  check, and slash marks inside the cloud body.

### Changed

- Renamed the CSS prefix to `stackdiorama-` everywhere:
  component classes, CSS variables (`--stackdiorama-coral`, ...),
  Tailwind theme tokens and utilities (`bg-stackdiorama-coral`,
  `rounded-stackdiorama`, `font-stackdiorama`, `text-stackdiorama-md`,
  `p-stackdiorama-4`, `stackdiorama-md:` breakpoints), keyframes, and
  `data-stackdiorama-action`.

## [0.1.4] - 2027-01-01

### Changed
- Component single-class styles rewritten as Tailwind CSS v4 utilities in TSX (304 classes); styles.css keeps only complex selectors (descendant, pseudo, media, keyframes).

### Fixed

- Tailwind CSS v4 integration: component rules now live in the
  `components` cascade layer so utilities passed through `className`
  override them, the `tailwind.css` entry declares the shipped JS as
  a Tailwind content source (`@source`), and the theme maps the
  font-size and spacing tokens (`text-stackdiorama-md`, `p-stackdiorama-4`, ...).

### Added

- Every component accepts `color`, `background`, `radius`, and
  gradient control (`gradient` enable/disable plus
  `gradientFrom`/`gradientTo`), applied through the exported
  `CustomizableProps` type and `customStyle` helper. `AiChatBox`
  role labels (`userLabel`, `assistantLabel`, `systemLabel`) and the
  notifications `markAllReadLabel` are customizable too.
- Every component is customizable: `children` where content makes
  sense, `attributes` for custom HTML attributes (`data-*`, `aria-*`,
  `id`, `title`) on the root element, `className`/`style` everywhere,
  and `placeholder` on every text-entry component including `Select`
  and `CodeEditor`. Default appearance is unchanged.

- `CodeEditor` now supports every CodeMirror 6 language (143 built in,
  PHP included) by name, lazy-loaded with dynamic imports so only the
  language in use enters the bundle. Custom languages pass any
  CodeMirror extension through `languageExtension` (install the
  language package, for example `@codemirror/lang-php`, in your own
  app); extra extensions go through `extensions`.

- `AddToCart` button: click enters a disabled, aria-busy loading wait
  with a spinner and/or progress bar, customizable duration, labels,
  icons, colors, and variant, async `onAdd` support, and a success state.
- `CartList`: cart items swipe or drag left following the finger and
  snap open to reveal a delete button, with keyboard-accessible delete
  and customizable threshold, delete label, colors, and item content.
- Complete catalogue: Combobox, SearchField, DatePicker, MediaUpload,
  ChatBox, AiChatBox, Messenger, Carousel, SortableList, AvatarGroup,
  NumberField, TimePicker, FileUpload, RangeSlider, ToggleGroup, Banner,
  TrackStyles, Chart, Calendar, CodeHighlight, List, DescriptionList,
  and Popover. Every catalogue component is now implemented.
- Tailwind CSS v4 integration: `@stackdio/stackdiorama/tailwind.css`
  entry and `@stackdio/stackdiorama/theme.css` theme mapping Stackdio
  tokens to Tailwind utilities.

## [0.1.0] - 2026-12-31

### Added

- First release of `@stackdio/stackdiorama`, the Stackdio UI component
  library for React.
- Primitives and forms: Avatar, Badge, Button, Card, Checkbox, Chip,
  Divider, IconButton, Input, Kbd, Radio, Rating, SegmentedControl,
  Select, Skeleton, Slider, Spinner, Switch, Tabs, Textarea.
- Feedback and overlay: Accordion, Alert, Drawer, EmptyState, Modal,
  Timeline, StepFlow, Toast, Tooltip.
- Navigation and layout: BottomNav, Breadcrumb, DashboardShell, Hero,
  Navbar, Sidebar, StatCard, Table.
- Media and player: AudioBar, DynamicIsland, Equalizer, FullPlayer,
  FloatingPlayer, Lyrics, MiniPlayer, MusicCard, Orbit, Player,
  ProgressBar, TrackList, TrackRow.
- Per-component and per-icon TypeScript declarations, for example
  `dist/Orbit.d.ts` and `dist/Icons/PlayIcon.d.ts`.
- Per-file tree-shakeable icons: PlayIcon, PauseIcon, HeartIcon, SearchIcon.
  Icons are never exported from the main entry.
- Stackdio brand tokens (`stackdioColors`) and `styles.css`.
- Mocha unit tests, ESLint flat config, GitHub Actions CI, and an npm
  publish workflow on GitHub Release.
