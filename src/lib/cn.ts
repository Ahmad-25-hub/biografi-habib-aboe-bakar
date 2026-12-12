type ClassValue = string | false | null | undefined;

/** Menggabungkan className secara kondisional. */
export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(" ");
}
