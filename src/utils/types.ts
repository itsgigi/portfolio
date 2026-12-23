export type Project = {
  name: string;
  description: string;
  /** Who it was for, e.g. "Client" or "Joivy". */
  client?: string;
  /** The headline result, shown big on the card, e.g. "+40% monthly visits". */
  impact?: string;
  url?: string;
  storeUrl?: string;
  image?: string;
  stack?: string[];
  bullets?: string[];
  /** What I did on it, e.g. "Design + full-stack" */
  role?: string;
  /** The details worth showing off: a short title and one or two sentences each */
  highlights?: { title: string; text: string }[];
  isTryable?: boolean;
  /** A few numbers shown in a row under the summary */
  figures?: { value: string; label: string }[];
  /** The long version, told in chapters */
  story?: Chapter[];
};

export type Chapter = {
  /** Short name used in the chapter index, e.g. "SEO" */
  tag: string;
  title: string;
  text: string[];
  image?: { src: string; alt: string };
  gallery?: { name: string; note: string; poster: string; video?: string }[];
  /** The steps of a process, drawn as a row of pills */
  flow?: string[];
  points?: { title: string; text: string }[];
};

export type Message = {
  sender: "user" | "system";
  content: string;
};
