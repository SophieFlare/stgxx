const listeners = {};

export const emit = (event, data) => {
  if (!listeners[event]) return;

  listeners[event].forEach((callback) => {
    callback(data);
  });
};

export const on = (event, callback) => {
  if (!listeners[event]) {
    listeners[event] = [];
  }

  listeners[event].push(callback);

  // return unsubscribe function
  return () => {
    listeners[event] = listeners[event].filter(
      (cb) => cb !== callback
    );
  };
};