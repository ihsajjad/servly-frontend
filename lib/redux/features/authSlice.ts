import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserType } from "../../data-types";

export interface InitialStateTypes {
  user: UserType | null;
  isLoading: boolean;
}

const initialState: InitialStateTypes = {
  user: null,
  isLoading: true,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserType | null>) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setUser, clearUser, setLoading } = authSlice.actions;

export default authSlice.reducer;
