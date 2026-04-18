import { useSocket } from "./useSocket";
import TerminalLogs from "./TerminalLogs";
import SopoTerminal from "./SopoTerminal";

export default function App() {
  const { messages, sendMessage } = useSocket();

  return (
    <>
      <TerminalLogs sendMessage={sendMessage} />
      <SopoTerminal logs={messages} />
    </>
  );
}