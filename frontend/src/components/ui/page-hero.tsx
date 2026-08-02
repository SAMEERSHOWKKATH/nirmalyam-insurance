import Image from "next/image";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20",
        className
      )}
    >
      <Image
        src="/images/hero-family.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[center_30%]"
        sizes="100vw"
      />
      <div className="campaign-hero-overlay absolute inset-0" aria-hidden />

      <div className="container-narrow relative z-10 px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-highlight">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display mt-2 max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">{description}</p>
        )}
      </div>
    </section>
  );
}
