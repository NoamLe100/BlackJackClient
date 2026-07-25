import { CHIP_VALUES } from "../constants";

type ChipsProps = {
  onChipClick: (value: number) => void;
};

function Chips({ onChipClick }: ChipsProps) {
  return (
    <div id="chips-row">
      {CHIP_VALUES.map((value) => (
        <div
          key={value}
          className={`chip chip-${value}`}
          onClick={() => onChipClick(value)}
        >
          {value}
        </div>
      ))}
    </div>
  );
}

export default Chips;