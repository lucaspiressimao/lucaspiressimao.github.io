import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
};

/** Editorial section opener: index and label in the margin, statement in the body column. */
export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="rule grid gap-y-6 pt-5 md:grid-cols-12 md:gap-x-6">
      <p className="eyebrow md:col-span-3">
        <span className="text-faint">({index})</span> {eyebrow}
      </p>
      <Reveal className="md:col-span-9">
        <h2 className="max-w-[18ch] text-balance text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
          {title}
        </h2>
        {description ? (
          <p className="mt-8 max-w-[56ch] text-base leading-7 text-muted md:text-lg md:leading-8">{description}</p>
        ) : null}
      </Reveal>
    </div>
  );
}
