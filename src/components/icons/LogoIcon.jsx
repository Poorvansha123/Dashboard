const LogoIcon = ({ size = 28, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#6C5CE7" />
    <path d="M8 10h10a6 6 0 010 12H8V10z" fill={color} />
    <circle cx="18" cy="16" r="3" fill="rgba(255,255,255,0.4)" />
  </svg>
);

export default LogoIcon;
