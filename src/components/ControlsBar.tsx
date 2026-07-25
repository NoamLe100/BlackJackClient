import type { GameActions } from "../types";
import Chips from "./Chips";
import Buttons from "./Buttons";

type ControlsBarProps = {
  betInput: number;
  isPlaying: boolean;
  actions: GameActions;
};

function ControlsBar({ betInput, isPlaying, actions }: ControlsBarProps) {
  return (
    <div id="controls-bar">
      <Chips onChipClick={actions.addChip} />
      <Buttons isPlaying={isPlaying} actions={actions} />

      <div id="bet-input-box">
        ${" "}
        <input
          type="number"
          min={1}
          value={betInput}
          onChange={(e) => actions.setBet(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default ControlsBar;