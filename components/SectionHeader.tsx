interface Props {
  index: string;
  kicker: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ index, kicker, title, description }: Props) {
  return (
    <div className="grid grid-cols-12 gap-6 mb-16 lg:mb-20">
      <div className="col-span-12 lg:col-span-2">
        <div className="flex lg:flex-col gap-3 items-baseline lg:items-start">
          <span className="font-mono text-[11px] text-bone-300 tracking-[0.15em]">
            §{index}
          </span>
          <span className="mono-tag">{kicker}</span>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-7">
        <h2 className="display-xl text-5xl lg:text-7xl text-bone-50">{title}</h2>
      </div>
      {description && (
        <div className="col-span-12 lg:col-span-3 lg:pt-6">
          <p className="text-bone-200 text-sm leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  );
}
