export const commands = {
  help: () => [
    "NETWORK TERMINAL COMMANDS:",
    "help        - show commands",
    "clear       - clear terminal",
    "whoami      - user info",
    "ping        - test connection",
    "ipconfig    - show local network config",
    "trace       - trace route to destination",
    "netstat     - show active connections",
    "route       - show routing table",
  ],

  whoami: () => ["guest@portfolio-terminal"],

  ping: () => [
    "PING 8.8.8.8",
    "Reply from 8.8.8.8: time=23ms",
    "Status: OK"
  ],

  ipconfig: () => [
    "Ethernet adapter:",
    "IP Address: 192.168.0.3",
    "Subnet Mask: 255.255.255.0",
    "Gateway: 192.168.0.1",
    "DNS: 8.8.8.8"
  ],

  netstat: () => [
    "Active Connections:",
    "TCP 192.168.0.3 → 8.8.8.8 ESTABLISHED",
    "TCP 192.168.0.3 → 192.168.0.1 ESTABLISHED"
  ],

  route: () => [
    "Destination      Gateway",
    "192.168.0.0/24  LAN",
    "0.0.0.0/0       WAN"
  ],
};