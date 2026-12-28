import Image from "next/image";

/**
 * Photograph for the right-hand column of a PageHero. Every top-level page
 * uses this so the heroes share one treatment: a fixed-ratio crop, a soft
 * navy shadow, and a hairline frame offset behind the picture (lg+ only —
 * on narrow screens the offset would push into the gutter).
 *
 * Files live in /public/images/stock; swap the file to change the picture.
 */
const ratios = {
  "4:3": "aspect-[4/3]",
  "5:3": "aspect-[5/3]",
} as const;

export default function HeroPhoto({
  src,
  alt,
  aspectRatio = "4:3",
  position = "center",
}: {
  src: string;
  alt: string;
  aspectRatio?: keyof typeof ratios;
  /** object-position, for nudging the crop. */
  position?: string;
}) {
  return (
    <figure className="relative m-0 lg:mb-4 lg:mr-4">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden translate-x-4 translate-y-4 border border-[#1E4B8F]/35 lg:block"
      />
      <div
        className={`relative overflow-hidden bg-[#E8EEF7] shadow-[0_24px_60px_-20px_rgba(22,57,110,0.4)] ${ratios[aspectRatio]}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
    </figure>
  );
}
