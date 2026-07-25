import type { Card } from "../types";
import { getImagePath } from "../types";

type HandProps = {
  owner: "player" | "dealer";
  cards: Card[];
  sum: number;
};

function Hand({ owner, cards, sum }: HandProps) {
  return (
    <>
      <div id={`${owner}-hand`}>
        {cards.map((card) => (
          <img
            key={`${card.value}-${card.suit}`}
            src={getImagePath(card)}
            alt={`${card.value} of ${card.suit}`}
            className="card-img"
          />
        ))}
      </div>
      <div className="sum" id={`${owner}-sum`}>
        {sum}
      </div>
    </>
  );
}

export default Hand;    