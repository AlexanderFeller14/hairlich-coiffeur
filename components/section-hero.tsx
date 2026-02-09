import type { ReactNode } from "react";

type Props = {
  title: string;
  eyebrow?: string;
  intro: string;
  actions?: ReactNode;
};

export function SectionHero({ title, eyebrow, intro, actions }: Props) {
  return (
    <section className="mx-auto mt-10 w-full max-w-6xl px-5 md:px-8">
      <div className="section-shell">
        <div className="lux-card rounded-[2rem] p-7 md:p-12">
          {eyebrow ? <p className="text-sm uppercase tracking-[0.18em] text-cocoa">{eyebrow}</p> : null}
          <h1 className="mt-2 font-serif text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cocoa md:text-lg">{intro}</p>
          {actions ? <div className="mt-7">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
