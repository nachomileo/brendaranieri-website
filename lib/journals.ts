export type JournalImage = { src: string; alt: string; width: number; height: number };
export type JournalEntry = {
  number: string;
  title: string;
  meta: string;
  text: string[];
  images: JournalImage[];
  sequences?: { label: string; images: JournalImage[]; layout?: "slider" | "grid" }[];
  wideText?: boolean;
  afterImages?: JournalImage[];
  editorialNotes?: { title: string; meta: string; text: string[]; images: JournalImage[]; href?: string }[];
};
