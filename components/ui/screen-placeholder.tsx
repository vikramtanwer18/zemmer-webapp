import type { ReactNode } from "react";
import type { ScreenLayout } from "@/content/screenshots";
import type { Plate } from "@/content/types";
import { cx } from "./cx";
import { plateBg } from "./plate";

/*
 * App-shaped skeleton screens shown until real screenshots arrive (content/screenshots.ts).
 * Shapes only: no names, numbers or text, so nothing on the page is invented. Built from theme
 * tokens, so they follow the light and dark themes.
 */

const bar = "rounded-full bg-steel/70";
const block = "rounded-control bg-concrete";

function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cx("block h-2", bar, className)} style={{ width: w }} />;
}

/** Heights for the chart bars, fixed so server and client render the same. */
const chart = [38, 62, 45, 80, 56, 70, 48, 88, 64, 74, 52, 92];

function Kpis({ accent }: { accent: string }) {
  return (
    <div className="grid grid-cols-4 gap-[2%]">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-control border border-steel/60 bg-paper p-[6%]">
          <Bar w="55%" />
          <span className={cx("mt-[10%] block h-3 w-[70%] rounded-full", i === 0 ? accent : "bg-steel")} />
        </div>
      ))}
    </div>
  );
}

function Rows({ count, accent, avatar = true }: { count: number; accent: string; avatar?: boolean }) {
  return (
    <div className="divide-y divide-steel/50">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex items-center gap-[3%] py-[1.6%]">
          {avatar ? <span className="size-4 shrink-0 rounded-full bg-steel/80" /> : null}
          <span className="flex flex-1 flex-col gap-1">
            <Bar w={`${40 + ((i * 13) % 30)}%`} />
            <Bar w={`${22 + ((i * 7) % 18)}%`} className="h-1.5 bg-steel/45" />
          </span>
          <span className={cx("h-3 w-[12%] shrink-0 rounded-full", i % 3 === 1 ? accent : "bg-steel/60")} />
        </div>
      ))}
    </div>
  );
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-control border border-steel/60 bg-paper p-[3%]", className)}>{children}</div>;
}

function DesktopMain({ layout, accent }: { layout: ScreenLayout; accent: string }) {
  switch (layout) {
    case "dashboard":
      return (
        <div className="flex h-full flex-col gap-[3%]">
          <Kpis accent={accent} />
          <div className="grid flex-1 grid-cols-12 gap-[2%]">
            <Card className="col-span-7 flex flex-col">
              <Bar w="30%" />
              <div className="mt-[4%] flex flex-1 items-end gap-[3%]">
                {chart.map((h, i) => (
                  <span
                    key={i}
                    className={cx("flex-1 rounded-t-control", i === chart.length - 1 ? accent : "bg-steel/70")}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </Card>
            <Card className="col-span-5">
              <Bar w="40%" />
              <div className="mt-[3%]">
                <Rows count={5} accent={accent} />
              </div>
            </Card>
          </div>
        </div>
      );
    case "list":
      return (
        <Card className="h-full">
          <div className="flex items-center justify-between">
            <Bar w="25%" />
            <span className={cx("h-4 w-[14%] rounded-control", accent)} />
          </div>
          <div className="mt-[3%]">
            <Rows count={8} accent={accent} />
          </div>
        </Card>
      );
    case "form":
      return (
        <Card className="h-full">
          <Bar w="30%" />
          <div className="mt-[4%] grid grid-cols-2 gap-x-[4%] gap-y-[5%]">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <Bar w="35%" className="h-1.5" />
                <span className={cx("block h-6", block)} />
              </div>
            ))}
          </div>
          <span className={cx("mt-[5%] block h-6 w-[22%] rounded-control", accent)} />
        </Card>
      );
    case "chat":
      return (
        <Card className="flex h-full flex-col">
          <div className="flex flex-1 flex-col justify-end gap-[3%]">
            {[60, 45, 70, 38, 55].map((w, i) => (
              <span
                key={i}
                className={cx(
                  "block h-7 rounded-control",
                  i % 2 ? cx("self-end", accent, "opacity-85") : "self-start bg-concrete",
                )}
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
          <span className={cx("mt-[4%] block h-6", block)} />
        </Card>
      );
    case "calendar":
      return (
        <Card className="flex h-full flex-col">
          <Bar w="25%" />
          <div className="mt-[3%] grid flex-1 grid-cols-7 gap-[1.5%]">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                className={cx("rounded-control", [3, 9, 12, 17, 23].includes(i) ? accent : "bg-concrete")}
              />
            ))}
          </div>
        </Card>
      );
    case "invoice":
      return (
        <div className="flex h-full justify-center">
          <Card className="flex w-[62%] flex-col">
            <div className="flex justify-between">
              <Bar w="35%" />
              <Bar w="20%" />
            </div>
            <div className="mt-[6%]">
              <Rows count={4} accent="bg-steel/60" avatar={false} />
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-steel/60 pt-[4%]">
              <Bar w="20%" />
              <span className={cx("h-3 w-[24%] rounded-full", accent)} />
            </div>
          </Card>
        </div>
      );
    case "board":
      return (
        <div className="grid h-full grid-cols-3 gap-[2%]">
          {[4, 3, 2].map((cards, c) => (
            <div key={c} className="flex flex-col gap-[4%] rounded-control bg-concrete p-[4%]">
              <Bar w="45%" />
              {Array.from({ length: cards }, (_, i) => (
                <div key={i} className="rounded-control border border-steel/60 bg-paper p-[8%]">
                  <Bar w="70%" />
                  <Bar w="45%" className="mt-1.5 h-1.5 bg-steel/45" />
                  <span
                    className={cx(
                      "mt-[8%] block h-2.5 w-[35%] rounded-full",
                      c === 1 && i === 0 ? accent : "bg-steel/60",
                    )}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function PhoneMain({ layout, accent }: { layout: ScreenLayout; accent: string }) {
  switch (layout) {
    case "pass":
      return (
        <div className="flex flex-col gap-[5%]">
          <div className="flex items-center gap-[5%]">
            <span className="size-8 shrink-0 rounded-full bg-steel/80" />
            <span className="flex flex-1 flex-col gap-1.5">
              <Bar w="60%" />
              <Bar w="40%" className="h-1.5 bg-steel/45" />
            </span>
          </div>
          <div className="rounded-control border border-steel/60 p-[8%]">
            <div className="mx-auto grid aspect-square w-[78%] grid-cols-5 gap-[6%]">
              {Array.from({ length: 25 }, (_, i) => (
                <span
                  key={i}
                  className={cx(
                    "rounded-control",
                    [0, 4, 20, 6, 12, 18, 8, 16, 24, 2].includes(i) ? "bg-ink" : "bg-concrete",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[5%]">
            <span className={cx("block h-12", block)} />
            <span className={cx("block h-12 rounded-control", accent, "opacity-90")} />
          </div>
        </div>
      );
    case "pay":
      return (
        <div className="flex flex-col gap-[5%]">
          <Bar w="45%" />
          <span className="block h-6 w-[60%] rounded-full bg-steel" />
          <Rows count={3} accent="bg-steel/60" avatar={false} />
          <span className={cx("mt-[4%] block h-10 rounded-control", accent)} />
        </div>
      );
    case "calendar":
      return (
        <div className="flex flex-col gap-[5%]">
          <div className="grid grid-cols-5 gap-[4%]">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={cx("block h-10 rounded-control", i === 1 ? accent : "bg-concrete")} />
            ))}
          </div>
          <Rows count={5} accent={accent} avatar={false} />
        </div>
      );
    case "invoice":
      return (
        <div className="flex flex-col gap-[5%]">
          <Bar w="50%" />
          <Rows count={4} accent="bg-steel/60" avatar={false} />
          <div className="flex items-center justify-between border-t border-steel/60 pt-[5%]">
            <Bar w="25%" />
            <span className={cx("h-3 w-[30%] rounded-full", accent)} />
          </div>
        </div>
      );
    default:
      return <Rows count={8} accent={accent} />;
  }
}

/** A placeholder app screen. `frame` decides the shape; the caller draws the outer frame. */
export function ScreenPlaceholder({
  layout,
  plate = "blue",
  frame,
  label,
}: {
  layout: ScreenLayout;
  plate?: Plate;
  frame: "desktop" | "phone";
  label: string;
}) {
  const accent = plateBg[plate];

  if (frame === "phone") {
    return (
      <div role="img" aria-label={label} className="flex aspect-[9/19] flex-col bg-paper px-[7%] pt-[6%] pb-[8%]">
        <div className="mb-[8%] flex items-center justify-between">
          <Bar w="18%" className="h-1.5" />
          <span className="h-3 w-[28%] rounded-full bg-rubber/80" />
          <Bar w="12%" className="h-1.5" />
        </div>
        <PhoneMain layout={layout} accent={accent} />
      </div>
    );
  }

  return (
    <div role="img" aria-label={label} className="flex aspect-[16/10] flex-col bg-paper">
      <div className="flex h-[7%] shrink-0 items-center gap-[1.5%] border-b border-steel/60 px-[2%]">
        <span className="size-2.5 rounded-full bg-steel" />
        <span className="size-2.5 rounded-full bg-steel" />
        <span className="size-2.5 rounded-full bg-steel" />
        <Bar w="14%" className="ml-[2%]" />
        <span className={cx("ml-auto block h-3.5 w-[18%]", block)} />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="flex w-[7%] shrink-0 flex-col items-center gap-[4%] border-r border-steel/60 py-[2%]">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={cx("aspect-square w-[46%] rounded-control", i === 1 ? accent : "bg-concrete")} />
          ))}
        </div>
        <div className="min-w-0 flex-1 bg-concrete/50 p-[2.5%]">
          <DesktopMain layout={layout} accent={accent} />
        </div>
      </div>
    </div>
  );
}
