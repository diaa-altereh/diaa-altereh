export function StatusBar({ ink, time = "9:41" }: { ink: "light" | "dark"; time?: string }) {
  return (
    <span className={`status-bar ink-${ink}`} aria-hidden="true">
      <span>{time}</span>
      <svg viewBox="0 0 78 14" fill="currentColor">
        <rect x="0" y="9" width="3.4" height="5" rx="1" />
        <rect x="5" y="6.4" width="3.4" height="7.6" rx="1" />
        <rect x="10" y="3.4" width="3.4" height="10.6" rx="1" />
        <rect x="15" y="0.4" width="3.4" height="13.6" rx="1" />
        <path d="M34 2.6c2.7 0 5.2 1 7 2.8l1.5-1.6A12.2 12.2 0 0 0 34 .4c-3.300 0-6.300 1.300-8.500 3.400L27 5.400a10 10 0 0 1 7-2.800Zm0 4.300c1.500 0 3 .6 4 1.600l1.600-1.600A8 8 0 0 0 34 4.700a8 8 0 0 0-5.600 2.200L30 8.500c1-1 2.500-1.600 4-1.600Zm2.600 3L34 12.700l-2.600-2.800a3.800 3.800 0 0 1 5.200 0Z" />
        <rect x="50.600" y="1.100" width="23" height="11.800" rx="3.600" fill="none" stroke="currentColor" strokeOpacity=".45" />
        <rect x="52.300" y="2.800" width="19.600" height="8.400" rx="2.200" />
        <path d="M75 5v4c.8-.3 1.400-1.100 1.400-2S75.800 5.300 75 5Z" opacity=".5" />
      </svg>
    </span>
  );
}
