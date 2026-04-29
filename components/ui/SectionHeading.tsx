interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
      <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-zinc-900">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mt-2 md:mt-0">
          {subtitle}
        </p>
      )}
    </div>
  );
}