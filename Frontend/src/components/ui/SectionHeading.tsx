interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  headingId,
}: SectionHeadingProps) {
  return (
    <div
      className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={headingId} className="h2">
        {title}
      </h2>
      {description && <p className="body-lg">{description}</p>}
    </div>
  );
}
