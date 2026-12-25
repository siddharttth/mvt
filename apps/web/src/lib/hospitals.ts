/** "Dr. Ashok Rajgopal" -> "AR": what we show in place of a photo we do not have permission to use. */
export const initials = (name: string) =>
  name.replace(/^(Dr|Mr|Ms|Mrs|Prof)\.?\s+/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

/** "Artemis Hospital" -> "AR", "Apollo Hospitals, Greams Road" -> "AG": skips words every hospital has. */
export const hospitalInitials = (name: string) => {
  const words = name.replace(/[,&]/g, " ").split(/\s+/).filter((w) => w && !/^(hospitals?|health|and|the|of)$/i.test(w));
  return words.length > 1 ? words.slice(0, 2).map((w) => w[0].toUpperCase()).join("") : (words[0] ?? name).slice(0, 2).toUpperCase();
};

/** Only images we host ourselves are shown; anything else falls back to initials. */
export const localPhoto = (url: string | null | undefined) => (url && url.startsWith("/") ? url : null);
