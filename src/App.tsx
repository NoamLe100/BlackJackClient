import { useState } from 'react'
import { startGame, hit, stand } from './requests'
import './App.css'

function App() {

  const [playerSum, setPlayerSum] = useState<number | null>(null)
  const [dealerSum, setDealerSum] = useState<number | null>(null)
  const [result, setResult] = useState<string | null>(null)

  const handleStartGame  = async () => {
    const data = await startGame(2500)
    setPlayerSum(data.playerSum)
    setDealerSum(data.dealerSum)
    setResult(null)

  }
  const handleHit = async()=>{
    const data = await hit()
    setPlayerSum(data.playerSum);
    if (data.busted) {
      setResult(data.result)
    }
  }
  const handleStand= async()=>{
    const data = await stand()
    setDealerSum(data.dealerSum)
    setResult(data.result)
  }
  return (
    
    <div id="table">
      <h1>Blackjack</h1>
      <p>Player sum: {playerSum ?? '-'}</p>
      <p>Dealer sum: {dealerSum ?? '-'}</p>
      <p>result: {result ?? '-'}</p>

      <div id="controls-bar">
        <button className="control-btn" onClick={handleStartGame}>Start Game</button>
        <button className="control-btn" onClick={handleHit}>Hit</button>
        <button className="control-btn" onClick={handleStand}>Stand</button>
      </div>
    </div>
    
  )
}


export default App
