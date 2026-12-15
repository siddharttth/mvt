import Image from "next/image";
import type { Photo } from "@/lib/content/photos";

/** A round photo inside the orbit ring. A row on phones, a column on desktop. Credits are on /photo-credits. */
export default function PhotoCircle({ photo, slug }: { photo: Photo; slug: string }) {
  return (
    <figure className="flex items-center gap-4 max-lg:mb-4 lg:flex-col lg:gap-3 lg:text-center">
      <div className="relative aspect-square w-28 shrink-0 lg:w-full lg:max-w-[18rem]">
        {/* orbit rings echo the logo */}
        <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-teal opacity-40" />
        <div className="absolute inset-1.5 overflow-hidden rounded-full bg-navy lg:inset-4">
          <Image src={`/photos/${slug}.jpg`} alt={photo.alt} fill priority sizes="(min-width: 1024px) 290px, 110px" className="object-cover" style={{ objectPosition: photo.position }} />
        </div>
      </div>
      <figcaption className="text-sm font-semibold text-navy">{photo.caption}</figcaption>
    </figure>
  );
}
