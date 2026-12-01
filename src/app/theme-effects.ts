import { startFluid } from "./fluid/sim";

export interface ThemeEffect {
  stop(): void;
  pulse?(): void;
}

/** Background effects a theme can name. Each is code shipped in the app; a theme only picks one by key. */
export const EFFECTS: Record<string, { label: string; start: () => ThemeEffect | null }> = {
  fluid: { label: "Fluid simulation", start: startFluid },
};

export const isEffect = (name: unknown): name is string =>
  typeof name === "string" && Object.hasOwn(EFFECTS, name);

let running: { name: string; effect: ThemeEffect } | undefined;

export function pulseThemeEffect(): void {
  if (!document.hidden) running?.effect.pulse?.();
}

/** Runs the named effect, stopping whichever ran before. Reduced motion runs none. */
export function syncEffect(name: string | undefined): void {
  if (running?.name === name) return;
  running?.effect.stop();
  running = undefined;
  const effect = name === undefined ? undefined : EFFECTS[name];
  if (effect === undefined || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const started = effect.start();
  if (started !== null) running = { name: name as string, effect: started };
}
