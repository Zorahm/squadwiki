export function Logo({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 96"
      width={size}
      height={size}
      style={{ flexShrink: 0 }}
    >
      <rect x="3" y="3" width="90" height="90" rx="22" fill="#8FA88C" stroke="#474B46" stroke-width="5" />
      <rect x="29" y="21" width="5" height="5" fill="#E4D5B4" />
      <rect x="64" y="28" width="4" height="4" fill="#E4D5B4" />
      <rect x="58" y="16" width="3" height="3" fill="#E4D5B4" opacity=".7" />
      <g fill="#D3BC8D">
        <rect x="42" y="24" width="6" height="6" />
        <rect x="42" y="30" width="6" height="6" /><rect x="48" y="30" width="6" height="6" />
        <rect x="36" y="36" width="6" height="6" /><rect x="42" y="36" width="6" height="6" /><rect x="48" y="36" width="6" height="6" /><rect x="56" y="34" width="5" height="5" />
        <rect x="36" y="42" width="6" height="6" /><rect x="54" y="42" width="6" height="6" />
        <rect x="30" y="48" width="6" height="6" /><rect x="36" y="48" width="6" height="6" /><rect x="54" y="48" width="6" height="6" />
        <rect x="30" y="54" width="6" height="6" /><rect x="36" y="54" width="6" height="6" /><rect x="54" y="54" width="6" height="6" />
      </g>
      <g fill="#F5F2E9">
        <rect x="42" y="42" width="6" height="6" /><rect x="48" y="42" width="6" height="6" />
        <rect x="42" y="48" width="6" height="6" /><rect x="48" y="48" width="6" height="6" />
        <rect x="42" y="54" width="6" height="6" /><rect x="48" y="54" width="6" height="6" />
      </g>
      <g fill="#474B46">
        <rect x="25" y="63" width="46" height="9" rx="4.5" transform="rotate(11 48 67.5)" />
        <rect x="25" y="63" width="46" height="9" rx="4.5" transform="rotate(-11 48 67.5)" />
      </g>
      <rect x="66" y="70" width="5" height="5" rx="1.5" fill="#D3BC8D" />
      <rect x="25" y="70" width="5" height="5" rx="1.5" fill="#D3BC8D" />
    </svg>
  );
}
