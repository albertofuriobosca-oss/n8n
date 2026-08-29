interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={`mb-12 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}>
      {eyebrow ? (
        <span className="mb-3 inline-block rounded-full border border-cube-blue/40 bg-cube-blue/10 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-cube-blueLight">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-base text-white/60">{description}</p> : null}
    </div>
  );
}
