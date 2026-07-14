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
    <div>
      <h1>Blackjack</h1>
      <button onClick={handleStartGame}>Start Game</button>
      <button onClick={handleHit}>hit</button>
      <button onClick={handleStand}>stand</button>
      <p>Player sum: {playerSum ?? '-'}</p>
      <p>Dealer sum: {dealerSum ?? '-'}</p>
      <p>result:{result ??'-'}</p>
    </div>
  )
}


export default App
