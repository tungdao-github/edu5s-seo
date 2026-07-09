// app/eduhub-homepage/SectionBoundary.jsx
// Error boundary cho từng section - adapted for Next.js (no import.meta.env)
import React from 'react';

const isDev = process.env.NODE_ENV === 'development';

export default class SectionBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(`[SectionBoundary] Lỗi ở section "${this.props.name}":`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return isDev ? (
        <div style={{ padding: 24, textAlign: 'center', color: '#f5222d', background: '#fff1f0' }}>
          Section "{this.props.name}" bị lỗi khi render — xem Console (F12) để biết chi tiết.
        </div>
      ) : null;
    }
    return this.props.children;
  }
}
