export const theme = {
  colors: {
    primary: '#6C5CE7',
    primaryLight: '#a29bfe',
    primaryDark: '#5849c2',

    sidebar: {
      bg: '#FFFFFF',
      text: '#6B7280',
      activeText: '#FFFFFF',
      activeBg: '#6C5CE7',
      hover: '#F5F3FF',
      hoverText: '#6C5CE7',
      proBg: '#6C5CE7',
      border: '#E8ECF4',
    },

    text: {
      primary: '#1A1A2E',
      secondary: '#6B7280',
      light: '#9CA3AF',
      white: '#FFFFFF',
      muted: '#CBD5E0',
    },

    background: {
      main: '#F8F9FD',
      card: '#FFFFFF',
      input: '#F1F3F9',
    },

    border: '#E8ECF4',

    graph: {
      blue: '#4285F4',
      green: '#34A853',
      purple: '#9B59B6',
      red: '#EA4335',
      yellow: '#FBBC04',
      orange: '#FF6D00',
      cyan: '#00BCD4',
      teal: '#26A69A',
    },

    cards: {
      sales: { bg: '#FFF5F5', icon: '#FF6B6B' },
      order: { bg: '#FFFBF0', icon: '#FFA800' },
      product: { bg: '#F0FFF4', icon: '#00C49A' },
      customer: { bg: '#F5F0FF', icon: '#7C3AED' },
    },

    status: {
      success: '#00C49A',
      successBg: '#E6FAF5',
      error: '#FF6B6B',
      errorBg: '#FFF5F5',
      warning: '#FFA800',
      warningBg: '#FFF9E6',
    },
  },

  breakpoints: {
    mobile: '@media (max-width: 480px)',
    mobileL: '@media (max-width: 600px)',
    tablet: '@media (max-width: 768px)',
    laptop: '@media (max-width: 1024px)',
    desktop: '@media (min-width: 1280px)',
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },

  borderRadius: {
    sm: '6px',
    md: '10px',
    lg: '14px',
    xl: '20px',
    full: '50%',
    pill: '999px',
  },

  shadows: {
    sm: '0 2px 8px rgba(108, 92, 231, 0.06)',
    md: '0 4px 16px rgba(108, 92, 231, 0.10)',
    lg: '0 8px 32px rgba(108, 92, 231, 0.14)',
    card: '0 2px 12px rgba(0, 0, 0, 0.06)',
  },

  fonts: {
    family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    size: {
      xs: '11px',
      sm: '12px',
      md: '14px',
      lg: '16px',
      xl: '20px',
      xxl: '24px',
      xxxl: '28px',
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  sidebar: {
    width: '240px',
    collapsedWidth: '0px',
  },

  header: {
    height: '72px',
  },

  transitions: {
    default: 'all 0.25s ease',
    fast: 'all 0.15s ease',
  },
};
