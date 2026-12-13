/* Logo provisória: ampulheta com caveira (D98). Cores seguem o tema. */
export function Logo({ tamanho = 56, ...resto }: { tamanho?: number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 512 512" fill="none" role="img" aria-label="Deadline" {...resto}>
      <rect width="512" height="512" rx="115.2" fill="var(--color-accent-fill)" />
      <path d="M145.848 88.9502H362.356C362.356 180.112 299.683 225.692 276.892 254.18C299.683 282.668 362.356 328.249 362.356 419.411H145.848C145.848 328.249 208.521 282.668 231.312 254.18C208.521 225.692 145.848 180.112 145.848 88.9502Z" fill="var(--color-text-on-accent)" />
      <rect x="100.267" y="49.0669" width="307.67" height="39.8832" rx="6.1017" fill="var(--color-text-on-accent)" />
      <rect x="100.267" y="419.41" width="307.67" height="39.8832" rx="6.1017" fill="var(--color-text-on-accent)" />
      <path d="M174.335 408.015H333.868C322.473 356.737 282.59 322.551 254.102 299.761C225.614 322.551 185.731 356.737 174.335 408.015Z" fill="var(--color-danger-fill)" />
      <path d="M254.102 220.566V276.592V332.619" stroke="var(--color-danger-fill)" strokeWidth="5.08475" strokeLinecap="round" />
      <path d="M185.73 168.717C185.73 111.741 219.916 94.6484 254.102 94.6484C288.287 94.6484 322.473 111.741 322.473 168.717C322.473 191.508 311.078 202.903 299.682 208.6H288.287V231.391H219.916V208.6H208.521C197.126 202.903 185.73 191.508 185.73 168.717Z" fill="var(--color-accent-fill)" />
      <circle cx="222.765" cy="163.018" r="20.5113" fill="var(--color-text-on-accent)" />
      <circle cx="285.439" cy="163.018" r="20.5113" fill="var(--color-text-on-accent)" />
      <path d="M237.009 219.994V231.389M254.102 219.994V231.389M271.195 219.994V231.389" stroke="var(--color-text-on-accent)" strokeWidth="2.0339" strokeLinecap="round" />
    </svg>
  );
}
