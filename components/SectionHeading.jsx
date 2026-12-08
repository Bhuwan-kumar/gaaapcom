export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false, className = '' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'text-center mx-auto' : ''} ${light ? 'is-light' : ''} ${className}`}>
      {eyebrow && <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}
