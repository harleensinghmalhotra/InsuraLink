interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 ${
          light ? 'text-white' : 'text-navy-700'
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-1 rounded-full mb-6 ${center ? 'mx-auto' : ''} ${
          light ? 'bg-gold-400' : 'bg-teal-400'
        }`}
      />
      {subtitle && (
        <p
          className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-cream-200' : 'text-warm-gray-500'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
