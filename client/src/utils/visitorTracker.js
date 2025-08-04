import { visitorsAPI } from './api';

// Get device information
const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  let device = 'Desktop';
  let browser = 'Unknown';
  let os = 'Unknown';

  // Detect device
  if (/Android/i.test(userAgent)) {
    device = 'Android';
  } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
    device = 'iOS';
  } else if (/Windows Phone/i.test(userAgent)) {
    device = 'Windows Phone';
  } else if (/Mobile/i.test(userAgent)) {
    device = 'Mobile';
  } else if (/Tablet/i.test(userAgent)) {
    device = 'Tablet';
  }

  // Detect browser
  if (/Chrome/i.test(userAgent)) {
    browser = 'Chrome';
  } else if (/Firefox/i.test(userAgent)) {
    browser = 'Firefox';
  } else if (/Safari/i.test(userAgent)) {
    browser = 'Safari';
  } else if (/Edge/i.test(userAgent)) {
    browser = 'Edge';
  } else if (/Opera/i.test(userAgent)) {
    browser = 'Opera';
  }

  // Detect OS
  if (/Windows/i.test(userAgent)) {
    os = 'Windows';
  } else if (/Mac/i.test(userAgent)) {
    os = 'macOS';
  } else if (/Linux/i.test(userAgent)) {
    os = 'Linux';
  } else if (/Android/i.test(userAgent)) {
    os = 'Android';
  } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
    os = 'iOS';
  }

  return { device, browser, os };
};

// Get timezone
const getTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) {
    return 'Unknown';
  }
};

// Generate session ID
const generateSessionId = () => {
  return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

// Get session ID from localStorage or create new one
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

// Track visitor
export const trackVisitor = async () => {
  try {
    const { device, browser, os } = getDeviceInfo();
    const timezone = getTimezone();
    const sessionId = getSessionId();
    const page = window.location.pathname;
    const referrer = document.referrer || 'Direct';

    const visitorData = {
      page,
      referrer,
      timezone,
      device,
      browser,
      os,
      sessionId
    };

    // Send tracking data to server
    await visitorsAPI.track(visitorData);
  } catch (error) {
    console.error('Error tracking visitor:', error);
  }
};

// Track page view
export const trackPageView = async (page) => {
  try {
    const { device, browser, os } = getDeviceInfo();
    const timezone = getTimezone();
    const sessionId = getSessionId();
    const referrer = document.referrer || 'Direct';

    const visitorData = {
      page,
      referrer,
      timezone,
      device,
      browser,
      os,
      sessionId
    };

    await visitorsAPI.track(visitorData);
  } catch (error) {
    console.error('Error tracking page view:', error);
  }
}; 