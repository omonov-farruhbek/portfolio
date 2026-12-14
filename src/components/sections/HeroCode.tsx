import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Tilt } from "@/components/ui/Tilt";
import { profile } from "@/content";
import type { Locale } from "@/i18n/routing";
import { localize } from "@/lib/content";

const Key = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-key)]">{children}</span>;
const Prop = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-prop)]">{children}</span>;
const Str = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-str)]">&quot;{children}&quot;</span>;
const Bool = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-bool)]">{children}</span>;

/**
 * Decorative editor window restating the hero's highlights as code. Hidden from screen readers:
 * the hero text already says all of it. Data comes from `profile`, so it never goes stale.
 */
export function HeroCode({ locale }: { locale: Locale }) {
  const lines: ReactNode[] = [
    <>
      <Key>const</Key> developer = {"{"}
    </>,
    ...profile.highlights.map((highlight) => (
      <Fragment key={highlight.key}>
        {"  "}
        <Prop>{highlight.key}</Prop>: <Str>{localize(highlight.code, locale)}</Str>,
      </Fragment>
    )),
    <>
      {"  "}
      <Prop>stack</Prop>: [
    </>,
    ...profile.stack.map((tech) => (
      <Fragment key={tech}>
        {"    "}
        <Str>{tech}</Str>,
      </Fragment>
    )),
    <>{"  "}],</>,
    <>
      {"  "}
      <Prop>openToWork</Prop>: <Bool>{String(profile.openToWork)}</Bool>,
    </>,
    <>{"};"}</>,
    <>
      <Key>export default</Key> developer;
      <span className="caret ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] bg-[var(--text-grad-from)]" />
    </>,
  ];

  return (
    <div aria-hidden className="relative">
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-70 blur-2xl" />
      <div className="float-slow">
        <Tilt className="relative rounded-2xl">
          <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(140deg,var(--text-grad-from),transparent_35%,transparent_65%,var(--text-grad-to))] opacity-70" />
          <div className="relative overflow-hidden rounded-2xl bg-surface/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">developer.ts</span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-6">
              {lines.map((line, index) => (
                <div
                  key={index}
                  className="code-line grid grid-cols-[2ch_1fr] gap-x-4"
                  style={{ "--line": index } as CSSProperties}
                >
                  <span className="text-right text-muted select-none">{index + 1}</span>
                  <span className="break-words whitespace-pre-wrap text-fg">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Tilt>
      </div>
    </div>
  );
}
