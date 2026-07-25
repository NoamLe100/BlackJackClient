import { useGame } from "./useGame";
import Header from "./components/Header";
import Hand from "./components/Hand";
import ControlsBar from "./components/ControlsBar";
import "./App.css";

function App() {
  const { game, result, betInput, isPlaying, actions } = useGame();

  return (
    <div id="table">
      <Header balance={game.playerBalance} />
      <div id="table-outline" />

      <Hand owner="dealer" cards={game.dealerCards} sum={game.dealerSum} />
      <p id="result">{result}</p>
      <Hand owner="player" cards={game.playerCards} sum={game.playerSum} />

      <ControlsBar
        betInput={betInput}
        isPlaying={isPlaying}
        actions={actions}
      />
    </div>
  );
}

export default App;