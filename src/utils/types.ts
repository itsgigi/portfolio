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
  isTryable?: boolean;
};

export type Message = {
  sender: "user" | "system";
  content: string;
};
