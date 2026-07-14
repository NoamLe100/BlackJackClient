import axios from "axios"

const client = 'http://localhost:3000'



export const startGame = async (money: number) => {
  const response = await axios.post(`${client}/start`, { money })
  return response.data
}

export const hit = async () => {
  const response = await axios.post(`${client}/hit`)
  return response.data
}

export const stand = async () => {
  const response = await axios.post(`${client}/stand`)
  return response.data
}

   