import type { FoundationsFormsExampleName } from "./FoundationsFormsExamples";

const bare = `const bare = {
  padding: 0,
  border: "none",
  borderRadius: 0,
  background: "transparent",
} as const;`;

export const foundationsFormsExampleCode: Record<FoundationsFormsExampleName, string> = {
  "Typography \u00b7 Stackdio Sans": `import { Typography } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <Typography showTitle={false} style={bare} />;
}`,
  ColorPalette: `import { ColorPalette } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <ColorPalette showTitle={false} style={bare} />;
}`,
  SpacingScale: `import { SpacingScale } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <SpacingScale showTitle={false} style={bare} />;
}`,
  "Radius \u00b7 Brandmark": `import { Brandmark, Radius } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}
const column = { display: "grid", gap: "0.875rem" } as const;
const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.625rem",
} as const;
const muted = {
  color: "var(--stackdiorama-muted)",
  fontSize: "0.8125rem",
} as const;

export function Example() {
  return (
    <div style={column}>
      <Radius showTitle={false} style={bare} />
      <div style={{ ...row, marginTop: "0.25rem" }}>
        <Brandmark size={35} label="Brandmark, small" />
        <Brandmark size={54} label="Brandmark, medium" />
        <div>
          <strong style={{ display: "block" }}>Geometric Stack</strong>
          <small style={muted}>
            Coral on top, orange in the middle, gold at the base. Never reorder the layers.
          </small>
        </div>
      </div>
    </div>
  );
}`,
  Elevation: `import { Elevation } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <Elevation showTitle={false} style={bare} />;
}`,
  Motion: `import { Motion } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <Motion showTitle={false} style={bare} />;
}`,
  Breakpoints: `import { Breakpoints } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <Breakpoints showTitle={false} style={bare} />;
}`,
  DesignTokens: `import { DesignTokens } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <DesignTokens showTitle={false} style={bare} />;
}`,
  ReactComponentMap: `import { ReactComponentMap } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

${bare}

export function Example() {
  return <ReactComponentMap showTitle={false} style={bare} />;
}`,
  TextField: `import { TextField } from "@stackdio/stackdiorama";
import MailIcon from "@stackdio/stackdiorama/Icons/MailIcon";
import LockIcon from "@stackdio/stackdiorama/Icons/LockIcon";
import SearchIcon from "@stackdio/stackdiorama/Icons/SearchIcon";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;

export function Example() {
  return (
    <div style={column}>
      <TextField
        label="Artist name"
        placeholder="e.g. ORU"
        defaultValue={"\\u304a\\u308b (ORU)"}
        hint="This name appears on your profile and releases."
      />
      <TextField
        label="Email"
        type="email"
        placeholder="artist@stackdio.id"
        icon={<MailIcon size={18} />}
      />
      <TextField
        label="Password"
        type="password"
        defaultValue="rahasia123"
        icon={<LockIcon size={18} />}
      />
      <TextField
        label="Search tracks"
        type="search"
        placeholder={"Title, artist, or album\\u2026"}
        icon={<SearchIcon size={18} />}
        clearable
      />
      <TextField
        label="Username"
        defaultValue="oru"
        suffix={
          <span style={{ paddingRight: "0.5rem", fontSize: "0.78125rem", fontWeight: 700, color: "var(--stackdiorama-faint)" }}>
            .stackdio.id
          </span>
        }
      />
    </div>
  );
}`,
  "TextField \u00b7 validation states": `import { TextField } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;
const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.625rem",
} as const;

export function Example() {
  return (
    <div style={column}>
      <TextField
        label="Release title *"
        placeholder="Required"
        required
        error="Title is empty. Every release needs a title."
      />
      <TextField
        label="ISRC"
        defaultValue="ID-A12-26-00042"
        success="ISRC format is valid and has never been used."
      />
      <TextField label="Artist ID (read-only)" defaultValue="ART-2026-0042" readOnly />
      <TextField
        label="Royalty split (disabled)"
        defaultValue="Locked after the release goes live"
        disabled
      />
      <div style={row}>
        <div style={{ flex: 1, minWidth: "9.375rem" }}>
          <TextField label="Release date" type="date" defaultValue="2027-01-15" />
        </div>
        <div style={{ flex: 1, minWidth: "8.125rem" }}>
          <TextField label="Release time" type="time" defaultValue="19:00" />
        </div>
      </div>
    </div>
  );
}`,
  Textarea: `import Textarea from "@stackdio/stackdiorama/Textarea";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;

export function Example() {
  return (
    <div style={column}>
      <Textarea
        label="Artist bio"
        maxLength={280}
        placeholder={"Tell the story of your music in 280 characters\\u2026"}
        defaultValue="Japanese pop rock band. Songs about daily life, the road home, and still being alive."
      />
      <Textarea
        label="Lyrics (disabled)"
        disabled
        defaultValue="Lyrics are locked because this release is already in the distribution queue."
      />
    </div>
  );
}`,
  "Stepper \u00b7 OtpInput": `import { useState } from "react";
import { OtpInput, Stepper } from "@stackdio/stackdiorama";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;
const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.625rem",
} as const;
const label = { fontSize: "0.8125rem", fontWeight: 700 } as const;
const muted = {
  color: "var(--stackdiorama-muted)",
  fontSize: "0.8125rem",
} as const;

export function Example() {
  const [quantity, setQuantity] = useState(2);
  const [code, setCode] = useState("");
  return (
    <div style={column}>
      <div>
        <span style={label}>Ticket quantity</span>
        <div style={{ ...row, marginTop: "0.5rem" }}>
          <Stepper value={quantity} min={0} onChange={setQuantity} aria-label="Quantity" />
          <span style={muted}>
            {"\\u00d7 Rp75,000 = "}
            <strong style={{ color: "var(--stackdiorama-text)" }}>
              Rp{(quantity * 75000).toLocaleString("en-US")}
            </strong>
          </span>
        </div>
      </div>
      <OtpInput
        label="6-digit verification code"
        length={6}
        value={code}
        onChange={setCode}
        hint={code.length === 6 ? "Code complete." : "Type 6 digits to verify."}
      />
    </div>
  );
}`,
  "DatePicker \u00b7 Calendar": `import { useState } from "react";
import Calendar from "@stackdio/stackdiorama/Calendar";
import type { CalendarVariant } from "@stackdio/stackdiorama/Calendar";
import DatePicker from "@stackdio/stackdiorama/DatePicker";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;
const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.625rem",
} as const;
const muted = {
  color: "var(--stackdiorama-muted)",
  fontSize: "0.8125rem",
} as const;
const calendarVariants: Array<{ value: CalendarVariant; label: string }> = [
  { value: "default", label: "Default" },
  { value: "rounded", label: "Rounded" },
  { value: "square", label: "Square" },
  { value: "pill", label: "Pill" },
  { value: "bordered", label: "Bordered" },
  { value: "ghost", label: "Ghost" },
  { value: "gradient", label: "Gradient selected" },
  { value: "today-outline", label: "Today outline" },
];

export function Example() {
  const [variant, setVariant] = useState<CalendarVariant>("default");
  const [releaseDate, setReleaseDate] = useState<Date | null>(new Date(2027, 0, 15));
  const selected = releaseDate
    ? releaseDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "No date selected";
  return (
    <div style={column}>
      <div role="group" aria-label="Calendar day button style" style={row}>
        {calendarVariants.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={variant === item.value}
            onClick={() => setVariant(item.value)}
            style={{
              minHeight: "2.25rem",
              padding: "0 0.75rem",
              border: "0.0625rem solid var(--stackdiorama-border)",
              borderRadius: "0.5625rem",
              background: variant === item.value ? "var(--stackdiorama-slate)" : "var(--stackdiorama-surface)",
              color: variant === item.value ? "#ffffff" : "var(--stackdiorama-text)",
              font: "inherit",
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <Calendar
        variant={variant}
        value={releaseDate}
        defaultMonth={new Date(2027, 0, 1)}
        onChange={setReleaseDate}
        style={{ padding: 0, border: "none", background: "transparent" }}
      />
      <p style={{ ...muted, margin: 0 }}>Selected: {selected}</p>
      <DatePicker
        label="Release date"
        variant={variant}
        value={releaseDate ? \`\${releaseDate.getFullYear()}-\${String(releaseDate.getMonth() + 1).padStart(2, "0")}-\${String(releaseDate.getDate()).padStart(2, "0")}\` : null}
        onChange={(_value, date) => setReleaseDate(date)}
      />
    </div>
  );
}`,
  "Combobox \u00b7 Autocomplete": `import { useState } from "react";
import Combobox from "@stackdio/stackdiorama/Combobox";
import "@stackdio/stackdiorama/styles.css";

const column = { display: "grid", gap: "0.875rem" } as const;
const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.625rem",
} as const;
const label = { fontSize: "0.8125rem", fontWeight: 700 } as const;
const artists = [
  { value: "oru", label: "\\u304a\\u308b (ORU)", description: "Japanese Pop Rock" },
  { value: "sinta-laras", label: "Sinta Laras", description: "Indie Pop" },
  { value: "arka-pradana", label: "Arka Pradana", description: "Folk" },
  { value: "nadia-rahma", label: "Nadia Rahma", description: "R&B" },
  { value: "dusk-avenue", label: "Dusk Avenue", description: "Alternative" },
  { value: "kala-senja", label: "Kala Senja", description: "Acoustic" },
  { value: "rimba-raya", label: "Rimba Raya", description: "Indie Rock" },
  { value: "tara-mahesa", label: "Tara Mahesa", description: "Electronic" },
];

export function Example() {
  const [artist, setArtist] = useState<string | null>(null);
  return (
    <div style={column}>
      <Combobox
        label="Featured artist"
        placeholder={"Search artists\\u2026"}
        options={artists}
        value={artist}
        onChange={setArtist}
        hint={"Start typing \\u2014 try \\u201coru\\u201d or \\u201csinta\\u201d."}
        clearable
      />
      <div>
        <span style={label}>Quick picks</span>
        <div style={{ ...row, marginTop: "0.5rem" }}>
          {artists.slice(0, 4).map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={artist === item.value}
              onClick={() => setArtist(item.value)}
              style={{
                minHeight: "2.25rem",
                padding: "0 0.75rem",
                border: "0.0625rem solid var(--stackdiorama-border)",
                borderRadius: "0.5625rem",
                background: artist === item.value ? "var(--stackdiorama-slate)" : "var(--stackdiorama-surface)",
                color: artist === item.value ? "#ffffff" : "var(--stackdiorama-text)",
                font: "inherit",
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`,
  "MediaUpload \u00b7 Dropzone": `import { useState } from "react";
import MediaUpload from "@stackdio/stackdiorama/MediaUpload";
import type { UploadFileItem } from "@stackdio/stackdiorama/MediaUpload";
import "@stackdio/stackdiorama/styles.css";

export function Example() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  return (
    <MediaUpload
      files={files}
      onFilesChange={setFiles}
      maxSize={200 * 1024 * 1024}
      secondaryLabel="Simulate a sample upload"
      onSecondaryClick={() => {
        const file = new File(["sample"], "kawaranai-rizumu.ogg", { type: "audio/ogg" });
        const id = \`sample-\${Date.now()}\`;
        setFiles((current) => [
          ...current,
          {
            id,
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            status: "uploading",
            progress: 0,
          },
        ]);
        [25, 50, 75, 100].forEach((progress, index) => {
          setTimeout(() => {
            setFiles((current) =>
              current.map((item) =>
                item.id === id
                  ? { ...item, progress, status: progress === 100 ? "done" : "uploading" }
                  : item,
              ),
            );
          }, 160 * (index + 1));
        });
      }}
      onUpload={async (_file, onProgress) => {
        for (const progress of [25, 50, 75, 100]) {
          onProgress(progress);
          await new Promise((resolve) => setTimeout(resolve, 160));
        }
      }}
    />
  );
}`,
};
