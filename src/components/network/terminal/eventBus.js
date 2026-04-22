const listeners = {};

/**
 * Subscribe to an event
 */
export const on = (event, callback) => {
  if (!listeners[event]) {
    listeners[event] = [];
  }

  // 🚫 prevent duplicate identical listeners (important in React strict mode)
  const exists = listeners[event].includes(callback);
  if (!exists) {
    listeners[event].push(callback);
  }

  // ✅ unsubscribe function
  return () => {
    listeners[event] = listeners[event].filter(
      (cb) => cb !== callback
    );

    // 🧹 cleanup empty event keys
    if (listeners[event].length === 0) {
      delete listeners[event];
    }
  };
};

/**
 * Emit an event
 */
export const emit = (event, data) => {
  if (!listeners[event]) return;

  // ⚡ copy array to prevent mutation issues during emit
  const subs = [...listeners[event]];

  subs.forEach((cb) => {
    try {
      cb(data);
    } catch (err) {
      console.error(`EventBus error in "${event}":`, err);
    }
  });
};

/**
 * Optional: clear everything (useful for reset / logout)
 */
export const clearEvents = () => {
  Object.keys(listeners).forEach((key) => {
    delete listeners[key];
  });
};