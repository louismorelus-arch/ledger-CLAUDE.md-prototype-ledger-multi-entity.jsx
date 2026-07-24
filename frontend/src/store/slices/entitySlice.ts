import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Entity {
  id: string;
  name: string;
  code: string;
  description: string;
  status: string;
}

interface EntityState {
  currentEntity: Entity | null;
  entities: Entity[];
}

const initialState: EntityState = {
  currentEntity: null,
  entities: [],
};

const entitySlice = createSlice({
  name: 'entity',
  initialState,
  reducers: {
    setCurrentEntity: (state, action: PayloadAction<Entity>) => {
      state.currentEntity = action.payload;
    },
    setEntities: (state, action: PayloadAction<Entity[]>) => {
      state.entities = action.payload;
    },
    addEntity: (state, action: PayloadAction<Entity>) => {
      state.entities.push(action.payload);
    },
  },
});

export const { setCurrentEntity, setEntities, addEntity } = entitySlice.actions;
export default entitySlice.reducer;
