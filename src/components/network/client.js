export const createPacket = (input) => {
  return {
    src: "192.168.0.2",
    dest: input.includes("192.168") ? "192.168.0.3" : "8.8.8.8",
    protocol: "TCP",
    payload: input,
  };
};