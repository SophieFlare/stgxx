import StartBtn from "./StartBtn";

const StartSection = ({ unlocked, started, onStart }) => {
  return (
    <StartBtn
      unlocked={unlocked}
      started={started}
      onClick={onStart}
    />
  );
};

export default StartSection;