export type Projects = {
  name: string;
  description: string;
  url: string;
  icons?: Icon[]
  bullets?: string[]
  showButton?: boolean;
  isTryable?: boolean;
  storeUrl?: string;
  screen?: string;
}
  
export type Icon = {
  name: string;
  url: string;
}

export type Message = {
  sender: "user" | "system", 
  content: string
}