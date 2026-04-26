// src/store/playerStore.js
let playerData = null;

export const setPlayer = (data) => {
  playerData = data;
};

export const getPlayer = () => playerData;