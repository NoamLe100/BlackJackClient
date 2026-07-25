import type { GameActions } from "../types";

type ButtonsProps = {
  isPlaying: boolean;
  actions: GameActions;
};

function Buttons({ isPlaying, actions }: ButtonsProps) {
  const buttons = [
    { label: "Place bet", onClick: actions.start, disabled: isPlaying },
    { label: "Hit", onClick: actions.hit, disabled: !isPlaying },
    { label: "Stand", onClick: actions.stand, disabled: !isPlaying },
    { label: "Double", onClick: actions.double, disabled: !isPlaying },
  ];

  return (
    <>
      {buttons.map(({ label, onClick, disabled }) => (
        <button
          key={label}
          className="control-btn"
          onClick={onClick}
          disabled={disabled}
        >
          {label}
        </button>
      ))}
    </>
  );
}

export default Buttons;