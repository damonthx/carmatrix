export type ClassValue = string | number | boolean | null | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  const append = (val: ClassValue) => {
    if (!val && val !== 0) return;
    if (Array.isArray(val)) {
      val.forEach(append);
    } else if (typeof val === "string" || typeof val === "number") {
      const str = String(val).trim();
      if (str) classes.push(str);
    }
  };

  inputs.forEach(append);
  return classes.join(" ");
}
