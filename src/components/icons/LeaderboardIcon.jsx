const LeaderboardIcon = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="12" width="4" height="9" rx="1" fill={color} />
    <rect x="10" y="7" width="4" height="14" rx="1" fill={color} />
    <rect x="17" y="3" width="4" height="18" rx="1" fill={color} opacity="0.7" />
  </svg>
);

export default LeaderboardIcon;
