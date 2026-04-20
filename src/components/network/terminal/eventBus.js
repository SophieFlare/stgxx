const listeners = {};

export const on = (event, callback) => {
  if (!listeners[event]) listeners[event] = [];

  listeners[event].push(callback);

  // ✅ return unsubscribe
  return () => {
    listeners[event] = listeners[event].filter((cb) => cb !== callback);
  };
};

export const emit = (event, data) => {
  if (!listeners[event]) return;

  listeners[event].forEach((cb) => cb(data));
};