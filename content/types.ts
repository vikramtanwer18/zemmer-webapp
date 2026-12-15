export type Plate = "blue" | "red" | "yellow" | "green";
export type FeatureStatus = "live" | "beta" | "coming-soon";

export interface FaqItem {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  body: string;
}
