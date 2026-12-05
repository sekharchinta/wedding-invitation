const PETALS = [
  { left: '8%', delay: '0s', size: 14, variant: 'a', color: '#E8C5B8', desktopOnly: false },
  { left: '21%', delay: '4.2s', size: 12, variant: 'b', color: '#D3B17B', desktopOnly: true },
  { left: '34%', delay: '8.5s', size: 15, variant: 'a', color: '#E5CFC3', desktopOnly: false },
  { left: '66%', delay: '2.4s', size: 13, variant: 'b', color: '#E8C5B8', desktopOnly: false },
  { left: '79%', delay: '6.8s', size: 11, variant: 'a', color: '#D3B17B', desktopOnly: true },
  { left: '91%', delay: '10.1s', size: 14, variant: 'b', color: '#E5CFC3', desktopOnly: false },
] as const;

/**
 * Restrained drifting petals for the Hero section.
 * Automatically disabled when the visitor prefers reduced motion.
 */
export function PetalLayer() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={petal.size}
          height={petal.size}
          style={{
            left: petal.left,
            top: '-24px',
            animationDelay: petal.delay,
          }}
          className={`absolute opacity-0 ${
            petal.variant === 'a' ? 'animate-petal-a' : 'animate-petal-b'
          } ${petal.desktopOnly ? 'hidden md:block' : 'block'}`}
        >
          <path
            d="M12 2C16.5 6.5 18 12.5 14.5 18.5C12.5 21.8 9.2 21.5 7.5 18.5C4.5 13 7 6.5 12 2Z"
            fill={petal.color}
            fillOpacity="0.45"
          />
        </svg>
      ))}
    </div>
  );
}
