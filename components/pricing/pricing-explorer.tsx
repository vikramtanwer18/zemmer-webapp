"use client";

import { Check } from "lucide-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/button";
import { planExtras } from "@/content/plan-extras";
import { cx } from "@/components/ui/cx";
import { track } from "@/lib/analytics";
import { signupUrl } from "@/lib/links";
import {
  availableCycles,
  billedLabel,
  cycleFromSlug,
  cycleLabel,
  cycleSlug,
  isIncluded,
  maxSavingPercent,
  planHighlights,
  planLimits,
  priceFor,
} from "@/lib/plans/derive";
import { formatINR } from "@/lib/plans/format";
import type { Cycle, Plan } from "@/lib/plans/schema";
import { limitText } from "./limit-text";

/**
 * Editorial choice, not API data: the plan we point most gyms to. The card gets a
 * "Recommended" note only when a plan with this code is in the API response.
 */
export const RECOMMENDED_PLAN_CODE = "growth";

/* ------------------------------------------------------------------ motion helpers */

/** cubic-bezier(.2,.8,.2,1), the site's one easing curve (CLAUDE.md §5.5). */
function zmEase(x: number): number {
  const p1x = 0.2,
    p1y = 0.8,
    p2x = 0.2,
    p2y = 1;
  const bez = (t: number, a: number, b: number) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  const dbez = (t: number, a: number, b: number) =>
    3 * (1 - t) * (1 - t) * a + 6 * (1 - t) * t * (b - a) + 3 * t * t * (1 - b);
  let t = x;
  for (let i = 0; i < 6; i++) {
    const d = dbez(t, p1x, p2x);
    if (Math.abs(d) < 1e-6) break;
    t -= (bez(t, p1x, p2x) - x) / d;
    t = Math.min(1, Math.max(0, t));
  }
  return bez(t, p1y, p2y);
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Counts to a new price over 250 ms. Screen readers get the final value only. */
function AnimatedAmount({ paise, instant }: { paise: number; instant: boolean }) {
  const [target, setTarget] = useState(paise);
  const [shown, setShown] = useState(paise);
  const [from, setFrom] = useState<number | null>(null);

  // React's "adjust state when a prop changes" pattern: decide here, animate in the effect.
  if (target !== paise) {
    setTarget(paise);
    if (instant || prefersReducedMotion()) {
      setShown(paise);
      setFrom(null);
    } else {
      setFrom(shown);
    }
  }

  useEffect(() => {
    if (from === null) return;
    let frame = 0;
    const start = performance.now();
    const duration = 250;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const value = from + (target - from) * zmEase(progress);
      // Whole rupees while moving, the exact value at the end.
      setShown(progress < 1 ? Math.round(value / 100) * 100 : target);
      if (progress < 1) frame = requestAnimationFrame(step);
      else setFrom(null);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [from, target]);

  return (
    <>
      <span aria-hidden="true">{formatINR(shown)}</span>
      <span className="sr-only">{formatINR(paise)}</span>
    </>
  );
}

/* ------------------------------------------------------------------ plate selector */

// Plate code by plan order: green 10 kg → yellow 15 kg → blue 20 kg → red 25 kg.
const plateClass = ["fill-plate-green", "fill-plate-yellow", "fill-plate-blue", "fill-plate-red"];
const plateKg = [10, 15, 20, 25];

/**
 * Signature element: a barbell seen from the side, one bumper plate per plan, growing with
 * the plan. Decorative reinforcement of the cards, so it is hidden from assistive tech.
 * Colours come from tokens, so it follows the light and dark themes.
 */
function PlateSelector({
  plans,
  active,
  onHover,
  onSelect,
}: {
  plans: Plan[];
  active: string | null;
  onHover: (code: string | null) => void;
  onSelect: (code: string) => void;
}) {
  const count = Math.min(plans.length, 4);
  const plateW = 32;
  const gap = 50;
  const minH = 64;
  const maxH = 136;
  const heights = plans.slice(0, count).map((_, i) => (count === 1 ? maxH : minH + ((maxH - minH) * i) / (count - 1)));
  const collarX = 96;
  const startX = collarX + 22;
  const width = startX + count * (plateW + gap) + 40;
  const cy = 80;

  return (
    <svg viewBox={`0 0 ${width} 190`} className="h-auto w-full max-w-[26rem]" aria-hidden="true" focusable="false">
      {/* bar, sleeve, collar */}
      <rect x="0" y={cy - 5} width={width} height="10" rx="2" className="fill-fog" />
      <rect x={collarX} y={cy - 9} width={width - collarX} height="18" rx="2" className="fill-steel" />
      <rect x={collarX} y={cy - 24} width="14" height="48" rx="2" className="fill-graphite" />
      {plans.slice(0, count).map((plan, i) => {
        const h = heights[i];
        const x = startX + i * (plateW + gap);
        const isActive = active === plan.code;
        const dimmed = active !== null && !isActive;
        return (
          <g
            key={plan.code}
            className="cursor-pointer transition-opacity duration-150 ease-zm"
            style={{ opacity: dimmed ? 0.35 : 1 }}
            onMouseEnter={() => onHover(plan.code)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(plan.code)}
          >
            <rect
              x={x}
              y={cy - h / 2}
              width={plateW}
              height={h}
              rx="4"
              className={cx(plateClass[i], isActive && "stroke-ink")}
              strokeWidth={isActive ? 2.5 : 0}
            />
            <rect
              x={x + plateW / 2 - 3}
              y={cy - h / 2 + 8}
              width="6"
              height={h - 16}
              rx="2"
              className="fill-white"
              opacity=".18"
            />
            <text
              x={x + plateW / 2}
              y={cy + maxH / 2 + 22}
              textAnchor="middle"
              fontSize="13"
              fontWeight={isActive ? 700 : 500}
              className="fill-ink"
              fontFamily="var(--font-instrument-sans), system-ui, sans-serif"
            >
              {plateKg[i]} kg
            </text>
            <text
              x={x + plateW / 2}
              y={cy + maxH / 2 + 40}
              textAnchor="middle"
              fontSize="12"
              className="fill-graphite"
              fontFamily="var(--font-instrument-sans), system-ui, sans-serif"
            >
              {plan.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ explorer */

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function readUrlPeriod(): string | null {
  return new URLSearchParams(window.location.search).get("period");
}

export interface PricingExplorerProps {
  plans: Plan[];
  /** Tax note from the API, e.g. "incl. GST". Shown next to every price. */
  taxNote: string;
}

export function PricingExplorer({ plans, taxNote }: PricingExplorerProps) {
  const cycles = availableCycles(plans);
  // ?period= is read on the client only (server snapshot is null), so the page stays static.
  const urlPeriod = useSyncExternalStore(subscribeToUrl, readUrlPeriod, () => null);
  const [selected, setSelected] = useState<Cycle | null>(null);
  const [activePlan, setActivePlan] = useState<string | null>(null);

  const fromUrl = cycleFromSlug(urlPeriod);
  const cycle: Cycle = selected ?? (fromUrl && cycles.includes(fromUrl) ? fromUrl : cycles[0]);
  // A period that came from the URL on load shows instantly; a click animates.
  const instant = selected === null;
  const hasRecommended = plans.some((p) => p.code === RECOMMENDED_PLAN_CODE);

  const changePeriod = useCallback((next: Cycle) => {
    setSelected(next);
    const url = new URL(window.location.href);
    url.searchParams.set("period", cycleSlug[next]);
    window.history.replaceState(window.history.state, "", url);
    track("period_change", { period: cycleSlug[next] });
  }, []);

  const scrollToPlan = useCallback((code: string) => {
    document.getElementById(`plan-${code}`)?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }, []);

  return (
    <div>
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <fieldset className="lg:col-span-7">
          <legend className="mb-3 text-small font-semibold">Billing period</legend>
          <div className="inline-grid w-full grid-flow-col gap-1 rounded-control border border-steel bg-paper p-1 sm:w-auto">
            {cycles.map((c) => {
              const saving = c === "MONTHLY" ? 0 : maxSavingPercent(plans, c);
              const checked = c === cycle;
              return (
                <label
                  key={c}
                  className={cx(
                    "relative flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-control px-4 py-1.5 text-center transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link",
                    checked ? "bg-ink text-concrete" : "text-ink hover:bg-concrete",
                  )}
                >
                  <input
                    type="radio"
                    name="billing-period"
                    value={cycleSlug[c]}
                    checked={checked}
                    onChange={() => changePeriod(c)}
                    className="sr-only"
                  />
                  <span className="text-small font-semibold">{cycleLabel[c]}</span>
                  {saving > 0 ? (
                    <span className={cx("text-micro tabular", checked ? "text-concrete/80" : "text-graphite")}>
                      Save up to {saving}%
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="hidden justify-end lg:col-span-5 lg:flex">
          <PlateSelector plans={plans} active={activePlan} onHover={setActivePlan} onSelect={scrollToPlan} />
        </div>
      </div>

      <h2 className="sr-only">Plans</h2>
      <div
        className={cx(
          "mt-10 grid gap-6",
          plans.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
          plans.length >= 4 && "xl:grid-cols-4",
        )}
      >
        {plans.map((plan, index) => {
          const price = priceFor(plan, cycle) ?? plan.prices[0];
          const highlights = planHighlights(plans, index);
          // API features first, then the card-only lines (support, abilities) from content/plan-extras.
          const items = [...highlights.items, ...planExtras(plan.code)];
          const limits = planLimits(plan).filter(isIncluded);
          const recommended = hasRecommended && plan.code === RECOMMENDED_PLAN_CODE;

          return (
            <article
              key={plan.code}
              id={`plan-${plan.code}`}
              aria-labelledby={`plan-${plan.code}-name`}
              onMouseEnter={() => setActivePlan(plan.code)}
              onMouseLeave={() => setActivePlan(null)}
              onFocus={() => setActivePlan(plan.code)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setActivePlan(null);
              }}
              className={cx(
                "flex flex-col rounded-panel border bg-paper p-6 lg:p-8",
                recommended ? "border-plate-blue outline-2 -outline-offset-2 outline-plate-blue" : "border-steel",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id={`plan-${plan.code}-name`} className="text-h3 font-semibold">
                  {plan.name}
                </h3>
                {recommended ? (
                  <span className="inline-flex h-6 items-center rounded-control bg-plate-blue px-2 text-micro font-semibold text-white">
                    Recommended
                  </span>
                ) : null}
              </div>
              {plan.description ? <p className="mt-1 text-small text-graphite">{plan.description}</p> : null}

              <div className="mt-6">
                <p className="flex flex-wrap items-baseline gap-x-2 tabular" data-testid={`price-${plan.code}`}>
                  <span className="font-display text-[3rem] leading-none font-extrabold">
                    <AnimatedAmount paise={price.monthlyEquivalentMinor} instant={instant} />
                  </span>
                  <span className="text-small text-graphite">a month</span>
                  <span className="text-small text-graphite">{taxNote}</span>
                </p>
                <p className="mt-2 min-h-5 text-small text-graphite tabular">
                  {price.months === 1 ? (
                    "Billed monthly"
                  ) : (
                    <>
                      {formatINR(price.amountMinor)} {billedLabel(price)}
                      {price.savingsPercent > 0 ? (
                        <span className="font-semibold text-ink">, save {price.savingsPercent}%</span>
                      ) : null}
                    </>
                  )}
                </p>
              </div>

              <a
                href={signupUrl({ location: "pricing-card", plan: plan.code })}
                className={buttonClass({
                  variant: recommended ? "primary" : "secondary",
                  size: "lg",
                  className: "mt-6 w-full",
                })}
                data-cta="pricing-card"
                data-plan={plan.code}
                onClick={() => track("plan_select", { plan: plan.code, period: cycleSlug[cycle] })}
              >
                Start free trial
                <span className="sr-only">, {plan.name} plan</span>
              </a>

              {limits.length ? (
                <ul className="mt-6 grid gap-1 border-y border-steel py-4 text-small tabular">
                  {limits.map((f) => (
                    <li key={f.key}>{limitText(f)}</li>
                  ))}
                </ul>
              ) : null}

              {items.length ? (
                <div className="mt-4">
                  <p className="text-small font-semibold">
                    {highlights.basedOn ? `Everything in ${highlights.basedOn}, plus:` : "Includes:"}
                  </p>
                  <ul className="mt-3 grid gap-2.5 text-small">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-2">
                        <Check
                          aria-hidden="true"
                          strokeWidth={2.25}
                          className="mt-0.5 size-4 shrink-0 text-plate-green"
                        />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
