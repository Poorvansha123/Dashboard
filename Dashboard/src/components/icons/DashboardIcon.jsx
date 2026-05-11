const DashboardIcon = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="8" height="8" rx="1.5" fill={color} />
    <rect x="13" y="3" width="8" height="8" rx="1.5" fill={color} opacity="0.7" />
    <rect x="3" y="13" width="8" height="8" rx="1.5" fill={color} opacity="0.7" />
    <rect x="13" y="13" width="8" height="8" rx="1.5" fill={color} opacity="0.4" />
  </svg>
);

export default DashboardIcon;
