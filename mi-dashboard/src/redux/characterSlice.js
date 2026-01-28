// src/redux/characterSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  lista: [],
  estadisticas: {
    total: 0,
    humanos: 0,
    aliens: 0,
  },
};

export const characterSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    setCharacters: (state, action) => {
      state.lista = action.payload;
      // Calculamos estadísticas básicas para el dashboard
      state.estadisticas.total = action.payload.length;
      state.estadisticas.humanos = action.payload.filter(c => c.species === 'Human').length;
      state.estadisticas.aliens = action.payload.filter(c => c.species === 'Alien').length;
    },
  },
});

export const { setCharacters } = characterSlice.actions;
export default characterSlice.reducer;