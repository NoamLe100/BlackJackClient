import axios from "axios"

const client = 'http://localhost:3000'



export const startGame = async (bet: number) => {
  const response = await axios.post(`${client}/start`, { bet })
  return response.data
}

export const hit = async () => {
  const response = await axios.post(`${client}/hit`)
  return response.data
}

export const stand = async () => {
  const response = await axios.post(`${client}/stand`,)
  return response.data
}

export const doubleDown = async () => {
  const response = await axios.post(`${client}/double`);
  return response.data;
};
export const getBalance = async () => {
  const response = await axios.get(`${client}/balance`)
  return response.data
}

   