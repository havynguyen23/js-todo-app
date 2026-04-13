const PREFIX = 'js-todo';

export const trackEvent = (action, params = {}) => {
  if (typeof gtag !== 'function') return;
  gtag('event', `${PREFIX}_${action}`, params);
};
