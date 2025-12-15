import { configureStore, createSlice } from "@reduxjs/toolkit";

//  Slice = une partie de l'état (ici les bouquets)
const bouquetsSlice = createSlice({
  name: "bouquets",
  initialState: { list: [] }, // état initial

  reducers: {
    // Charger la liste des bouquets
    setBouquets(state, action) {
      state.list = action.payload;
    },

    // Mettre à jour les likes d’un bouquet
    updateLikes(state, action) {
      const bq = state.list.find(b => b.id === action.payload.id);
      if (bq) bq.likes = action.payload.likes;
    }
  }
});

//  Export des actions
export const { setBouquets, updateLikes } = bouquetsSlice.actions;

//  Création du store global
export const store = configureStore({
  reducer: {
    bouquets: bouquetsSlice.reducer,
  },
});
