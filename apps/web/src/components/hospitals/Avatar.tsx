import Image from "next/image";
import { hospitalInitials, initials, localPhoto } from "@/lib/hospitals";

/** A photo when we hold one we may use, otherwise initials on the brand tint. */
export default function Avatar({ name, photoUrl, size = 64, round = true, hospital = false }: { name: string; photoUrl?: string | null; size?: number; round?: boolean; hospital?: boolean }) {
  const src = localPhoto(photoUrl);
  const shape = round ? "rounded-full" : "rounded-2xl";
  return src ? (
    <Image src={src} alt={name} width={size} height={size} className={`shrink-0 ${shape} object-cover`} style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center bg-[#d5e7e3] font-display text-navy ${shape}`} style={{ width: size, height: size, fontSize: size * 0.4 }}>
      {hospital ? hospitalInitials(name) : initials(name)}
    </span>
  );
}
